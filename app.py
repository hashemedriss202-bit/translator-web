from flask import Flask, render_template, request
from googletrans import Translator

app = Flask(__name__)
translator = Translator()

@app.route("/", methods=["GET", "POST"])
def index():
    translated_text = ""

    if request.method == "POST":
        text = request.form["text"]
        target = request.form["language"]

        translated_text = translator.translate(
            text, dest=target
        ).text

    return render_template(
        "index.html",
        translated_text=translated_text
    )

if __name__ == "__main__":
    import os

app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5000)))

