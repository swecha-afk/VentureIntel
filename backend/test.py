import os
from dotenv import load_dotenv
from mistralai.client import Mistral

load_dotenv()

client = Mistral(
    api_key=os.getenv("MISTRAL_API_KEY")
)

response = client.chat.complete(
    model="ministral-3b-2512",
    messages=[
        {
            "role": "user",
            "content": "Reply with exactly OK"
        }
    ],
    temperature=0,
)

print(response.choices[0].message.content)