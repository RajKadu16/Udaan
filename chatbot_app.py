from flask import Flask, request, jsonify
from flask_cors import CORS
from langdetect import detect
import google.generativeai as genai
import json

# Configure Gemini API
genai.configure(api_key="AIzaSyDULjoDTAgQy8scyQR6VCwHMC9cLs0jU2E")  # Replace with your key

# Load knowledge base (you can copy your JSON content here or load from file)
knowledge_base = {
    "website_info": {
        "purpose": "This platform helps athletes track training, diet, tournaments, and access scholarship information.",
        "contact": "Email: support@athleteplatform.com"
    },
    "tournament_rules": {
        "normal": "Age: 16-35. Weight categories apply. Helmets and safety gear mandatory. Normal tournaments follow standard Olympic rules. Fair play and sportsmanship required.",
        "disabled": "Adapted rules for differently-abled athletes. Wheelchairs or assistive devices allowed. Safety gear mandatory. Tournaments follow Paralympic rules with accessibility support. Inclusive fair play enforced.",
        "registration": "Select tournament → Fill personal & eligibility details → Submit documents → Confirm registration. Check deadlines and pay entry fees if applicable.",
        "general": "Athletes can withdraw before the tournament by notifying organizers. Appeals must be submitted within 24 hours of a match. Organizers may update rules; athletes must check before participation. Equipment will be inspected prior to tournament."
    },
    "faq": {
        "registration": "Go to Profile → Register → Fill details → Submit.",
        "update_profile": "Go to Profile → Edit → Save changes.",
        "scholarship_application": "Navigate to Scholarships → Select scheme → Upload documents → Submit."
    },
    "injury_tips": {
        "sprain": "Rest, Ice 15–20 mins, Compression, Elevation. Avoid strenuous activity. Consult a doctor if severe.",
        "muscle_strain": "Gentle stretching, warm compress, protein-rich diet. Avoid heavy workouts.",
        # ... include all your injury tips
    },
    "scholarships": {
        # ... include your scholarship data
    }
}

# Create model
model = genai.GenerativeModel("gemini-1.5-flash")

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "http://localhost:5173"}})

def generate_response(user_input):
    try:
        # Detect language
        lang_code = detect(user_input)
        language = {"en": "English", "hi": "hi-IN", "mr": "hi-IN"}.get(lang_code, "en-US")

        prompt = f"""
        You are a friendly sports assistant chatbot for Udaan platform.
        Answer the user in their language ({lang_code}) conversationally.
        You can handle:
        1. Website navigation
        2. Injury guidance
        3. Tournament rules (normal & disabled)
        4. Basic website info
        5. Scholarship information
        6. Training and diet queries

        Knowledge Base:
        Website Info: {knowledge_base['website_info']}
        Tournament Rules: {knowledge_base['tournament_rules']}
        FAQ: {knowledge_base['faq']}
        Injury Tips: {knowledge_base['injury_tips']}
        Scholarships: {knowledge_base['scholarships']}

        User Question: {user_input}

        Keep responses concise and helpful.
        """

        response = model.generate_content(prompt)
        return response.text, lang_code
    except Exception as e:
        return f"I apologize, but I'm experiencing technical difficulties. Please try again later. Error: {str(e)}", "en"

@app.route("/chat", methods=["POST", "OPTIONS"])
def chat():
    if request.method == "OPTIONS":
        return jsonify({"status": "ok"})
    
    try:
        data = request.json
        user_input = data.get("message", "")
        
        if not user_input:
            return jsonify({"error": "No message provided"}), 400
            
        reply_text, lang_code = generate_response(user_input)
        return jsonify({"reply": reply_text, "lang": lang_code})
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/health", methods=["GET"])
def health_check():
    return jsonify({"status": "healthy", "service": "chatbot"})

if __name__ == "__main__":
    print("🤖 Starting Chatbot server on port 5001...")
    app.run(port=5001, debug=True)