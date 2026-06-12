from dotenv import load_dotenv
import os

load_dotenv()

# Pull the Gemini key from the .env file
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")