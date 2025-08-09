// const messages = [
//     {
//         "sender": "user",
//         "message": "Hello."
//     },
//     {
//         "sender": "ai",
//         "message": "Hello there. My name is Gemini."
//     },
//     {
//         "sender": "user",
//         "message": "Who is father of microbiology? "
//     },
//     {
//         "sender": "ai",
//         "message": "The title \"Father of Microbiology\" is commonly attributed to **Louis Pasteur**. He was a French chemist and microbiologist who made significant contributions to the field, including the development of the germ\n theory of disease, pasteurization, and vaccines for diseases such as rabies and anthrax. His work laid the foundation for the study of microorganisms and their role in fermentation, disease, and hygiene.\n Another notable figure often mentioned in the context of microbiology is **Anton van Leeuwenhoek**, who is known for his pioneering work in microscopy and for being the first to observe and describe single-celled organisms, which he referred to as \"animalcules.\" While Pasteur is often called the father of microbiology for his broader contributions to the field, Leeuwenhoek is recognized for his foundational discoveries."
//     }
// ]

const chat = document.getElementById('chat');

// for (const message of messages) {
//     const newDiv = document.createElement('div');
//     newDiv.classList.add([message.sender]);
//     const divInner = document.createElement('div');
//     divInner.textContent = message.message;
//     newDiv.appendChild(divInner);
//
//     main.appendChild(newDiv);
// }

function user_chat_render(prompt) {
    const newDiv = document.createElement('div');
    newDiv.classList.add(["user"]);
    const divInner = document.createElement('div');
    divInner.textContent = prompt;
    newDiv.appendChild(divInner);

    chat.appendChild(newDiv);

}

function ai_chat_render(message) {
    const newDiv = document.createElement('div');
    newDiv.classList.add(["ai"]);
    const divInner = document.createElement('div');
    const md_text = marked.parse(message);
    divInner.innerHTML = md_text;
    console.log(md_text);
    newDiv.appendChild(divInner);

    chat.appendChild(newDiv);

}

let enabled = true;

const YOUR_API_KEY = "<API_KEY>";

const input_bar = document.getElementById("input");
const send_button = document.getElementById("Send");

async function generate() {
    if (!enabled) {
        return;
    } else {
        enabled = false;
    }

    const prompt = input_bar.value;

    if (prompt === "") {
        enabled = true;
        return;
    }

    input_bar.value = "";

    user_chat_render(prompt);

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${YOUR_API_KEY}`, {
        method: "POST",
        body: JSON.stringify({
            "contents": [{
                "parts": [
                    {
                        "text": prompt
                    }
                ]
            }]
        }),
        headers: {
            "Content-type": "application/json; charset=UTF-8"
        }
    }).then((response) => response.json());

    ai_chat_render(response["candidates"][0]["content"]["parts"][0]["text"]);

    enabled = true;
}

send_button.addEventListener("click", generate);
input_bar.addEventListener("keypress", (e) => {
    if (e.key === 'Enter') {
        generate();
    }
});
