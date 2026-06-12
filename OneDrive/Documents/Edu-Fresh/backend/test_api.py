import os
from dotenv import load_dotenv
import google.generativeai as genai

# 1. Force load the .env file
load_dotenv()

# 2. Grab the key
key = os.getenv("GEMINI_API_KEY")

if not key:
    print("❌ ERROR: Your API key is coming up as 'None'. Python cannot find it in your .env file!")
else:
    print("✅ SUCCESS: API Key loaded from .env!")
    
    # 3. Test the connection to Google
    try:
        genai.configure(api_key=key)
        print("Available models:")
        for m in genai.list_models():
            if 'generateContent' in m.supported_generation_methods:
                print(f" - {m.name}")
    except Exception as e:
        print(f"❌ Google rejected the key: {e}")