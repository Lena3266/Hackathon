def analyze_message(message):
    harmful_words = ['abuse', 'harass', 'threat', 'insult']
    for word in harmful_words:
        if word in message.lower():
            return "⚠️ Unsafe message. Please reconsider."
    return "✅ Safe message."

if __name__ == "__main__":
    msg = input("Type a message to check: ")
    print(analyze_message(msg))
