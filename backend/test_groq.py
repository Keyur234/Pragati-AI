import os
from dotenv import load_dotenv
import groq

load_dotenv()
api_key = os.getenv("GROQ_API_KEY")
if not api_key:
    print("GROQ_API_KEY not configured. Set it in backend/.env")
    exit(1)

client = groq.Groq(api_key=api_key)

for m in ["qwen/qwen3.8-27b", "openai/gpt-oss-120b", "groq/compound"]:
    try:
        res = client.chat.completions.create(
            model=m,
            messages=[{"role": "user", "content": "Respond with: OK"}],
            max_tokens=10
        )
        print(f"MODEL {m}: SUCCESS -> {res.choices[0].message.content.strip()}")
    except Exception as e:
        print(f"MODEL {m}: FAILED -> {e}")
