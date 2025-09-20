import pandas as pd
import joblib
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.ensemble import RandomForestRegressor, RandomForestClassifier
from sklearn.impute import SimpleImputer
import os

# Get the current directory
current_dir = os.path.dirname(os.path.abspath(__file__))

# Load dataset with correct path
csv_path = os.path.join(current_dir, "../data/nutrition_dataset.csv")
df = pd.read_csv(csv_path)


print(f"Dataset loaded with {len(df)} rows")

# Convert numeric columns, handling errors
for col in ["Age", "Height", "Weight", "Daily Calorie Target", "Protein", "Carbohydrates", "Fat"]:
    df[col] = pd.to_numeric(df[col], errors="coerce")

# Fill missing numeric values with median
numeric_cols = ["Age", "Height", "Weight", "Daily Calorie Target", "Protein", "Carbohydrates", "Fat"]
imputer = SimpleImputer(strategy='median')
df[numeric_cols] = imputer.fit_transform(df[numeric_cols])

# Encode categorical variables
categorical_cols = ["Gender", "Activity Level", "Fitness Goal", "Dietary Preference"]
encoders = {}
for col in categorical_cols:
    encoders[col] = LabelEncoder()
    df[col] = encoders[col].fit_transform(df[col].astype(str))

# Prepare features and targets
X = df[["Age", "Gender", "Height", "Weight", "Activity Level", "Fitness Goal", "Dietary Preference"]]
nutrient_targets = df[["Daily Calorie Target", "Protein", "Carbohydrates", "Fat"]]
meal_targets = df[["Breakfast Suggestion", "Lunch Suggestion", "Dinner Suggestion", "Snack Suggestion"]]

# Train nutrient model
X_train, X_test, y_train, y_test = train_test_split(X, nutrient_targets, test_size=0.2, random_state=42)
mask = ~y_train.isna().any(axis=1)
X_train_clean = X_train[mask]
y_train_clean = y_train[mask]

nutrient_model = RandomForestRegressor(n_estimators=100, random_state=42)
nutrient_model.fit(X_train_clean, y_train_clean)

# Train meal models
meal_models = {}
meal_encoders = {}
for meal in meal_targets.columns:
    # Filter out NaN values
    valid_indices = ~meal_targets[meal].isna()
    X_meal = X[valid_indices]
    y_meal = meal_targets[meal][valid_indices]
    
    enc = LabelEncoder()
    y_encoded = enc.fit_transform(y_meal.astype(str))
    
    clf = RandomForestClassifier(n_estimators=100, random_state=42)
    clf.fit(X_meal, y_encoded)
    
    meal_models[meal] = clf
    meal_encoders[meal] = enc

# Create model directory if it doesn't exist
model_dir = os.path.join(current_dir, "model")
os.makedirs(model_dir, exist_ok=True)

# Save models
joblib.dump(encoders, os.path.join(model_dir, "encoders.pkl"))
joblib.dump(nutrient_model, os.path.join(model_dir, "nutrient_model.pkl"))
joblib.dump(meal_models, os.path.join(model_dir, "meal_models.pkl"))
joblib.dump(meal_encoders, os.path.join(model_dir, "meal_encoders.pkl"))

print("✅ Models trained and saved successfully!")