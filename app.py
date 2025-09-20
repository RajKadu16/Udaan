from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import joblib
import os

# Initialize Flask app
app = Flask(__name__)
# Allow your React frontend port (5173) and common alternatives
CORS(app, origins=["http://localhost:5173", "http://localhost:5174", "http://localhost:3000"])

# Get the current directory
current_dir = os.path.dirname(os.path.abspath(__file__))
model_dir = os.path.join(current_dir, "model")

# Load saved models and encoders
try:
    encoders = joblib.load(os.path.join(model_dir, "encoders.pkl"))
    nutrient_model = joblib.load(os.path.join(model_dir, "nutrient_model.pkl"))
    meal_models = joblib.load(os.path.join(model_dir, "meal_models.pkl"))
    meal_encoders = joblib.load(os.path.join(model_dir, "meal_encoders.pkl"))
    print("All models loaded successfully!")
except Exception as e:
    print(f"Error loading models: {e}")
    # Create dummy models for testing if real models aren't available
    encoders = {}
    nutrient_model = None
    meal_models = {}
    meal_encoders = {}

# Feature columns for the nutrient model
X_columns = ["Age", "Gender", "Height", "Weight", "Activity Level", "Fitness Goal", "Dietary Preference"]

def safe_encode(encoder, value):
    """Encode a categorical value safely; if unseen, return a default (0)."""
    if value in encoder.classes_:
        return encoder.transform([value])[0]
    return 0

# Diet/meal recommendation function
def recommend_diet(age, gender, height, weight, activity, goal, preference):
    # If models aren't loaded, return dummy data for testing
    if nutrient_model is None:
        return {
            "Calories": 2000,
            "Protein (g)": 150,
            "Carbs (g)": 250,
            "Fat (g)": 70,
            "Breakfast Suggestion": "Oatmeal with berries and nuts",
            "Lunch Suggestion": "Grilled chicken salad with quinoa",
            "Dinner Suggestion": "Salmon with roasted vegetables",
            "Snack Suggestion": "Greek yogurt with honey"
        }
    
    # Encode categorical inputs
    gender_enc = safe_encode(encoders["Gender"], gender)
    activity_enc = safe_encode(encoders["Activity Level"], activity)
    goal_enc = safe_encode(encoders["Fitness Goal"], goal)
    preference_enc = safe_encode(encoders["Dietary Preference"], preference)

    # Prepare input dataframe
    user_input = pd.DataFrame(
        [[age, gender_enc, height, weight, activity_enc, goal_enc, preference_enc]],
        columns=X_columns
    )

    # Predict nutrients
    nutrients = nutrient_model.predict(user_input)[0]

    # Predict meals
    meals = {}
    for meal, model in meal_models.items():
        try:
            pred = model.predict(user_input)[0]
            meal_name = meal_encoders[meal].inverse_transform([pred])[0]
            meals[meal] = meal_name
        except:
            meals[meal] = "Recommendation not available"

    return {
        "Calories": round(nutrients[0]),
        "Protein (g)": round(nutrients[1]),
        "Carbs (g)": round(nutrients[2]),
        "Fat (g)": round(nutrients[3]),
        "Breakfast Suggestion": meals.get("Breakfast Suggestion", ""),
        "Lunch Suggestion": meals.get("Lunch Suggestion", ""),
        "Dinner Suggestion": meals.get("Dinner Suggestion", ""),
        "Snack Suggestion": meals.get("Snack Suggestion", "")
    }

# Health check route
@app.route("/health", methods=["GET"])
def health_check():
    return jsonify({"status": "healthy", "message": "Flask server is running"})

# Dummy register route
@app.route("/register", methods=["POST"])
def register():
    return jsonify({"message": "Registration successful"})

# Recommend route
@app.route("/recommend", methods=["POST", "OPTIONS"])
def recommend():
    if request.method == "OPTIONS":
        # Handle preflight request
        return jsonify({"status": "ok"}), 200
    
    try:
        data = request.get_json()
        if not data:
            return jsonify({"error": "No JSON data received"}), 400
            
        required_fields = ["age", "gender", "height", "weight", "activity", "goal", "preference"]
        for field in required_fields:
            if field not in data:
                return jsonify({"error": f"Missing field: {field}"}), 400

        result = recommend_diet(
            age=int(data["age"]),
            gender=data["gender"],
            height=float(data["height"]),
            weight=float(data["weight"]),
            activity=data["activity"],
            goal=data["goal"],
            preference=data["preference"]
        )
        return jsonify(result)
    except Exception as e:
        return jsonify({"error": str(e)}), 400

# Run the app
if __name__ == "__main__":
    print("Starting Flask server on http://localhost:5000")
    app.run(host="0.0.0.0", port=5000, debug=True)