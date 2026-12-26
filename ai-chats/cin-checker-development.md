# CIN Checker — Development Conversation

## ChatGPT Share Link

https://chatgpt.com/share/6b2fc13f-6628-83e8-851a-c4601d9b14c0

## Full Conversation

The original ChatGPT conversation is available through the share link above.



what is CIN Checker
Ganesh, CIN Checker usually refers to a tool or service that checks a company's CIN (Corporate Identification Number) in India.

What is CIN?
CIN stands for Corporate Identification Number. It is a unique identification number assigned to companies registered with the Ministry of Corporate Affairs (MCA), India.

Example format: U72900TN2020PTC123456

What does a CIN Checker do?
Verify a company: Check whether a company is registered.

Check company details: Find its registered name, registration date, and registered office.

Check company status: See whether it is active or inactive, based on available official records.

Help avoid fraud: Verify company information before accepting a job offer or doing business.

You can verify companies through the official Ministry of Corporate Affairs website: mca.gov.in.

One question: Where did you see “CIN Checker” — in a job application, a website, an app, or somewhere else? Tell me the context, and I'll explain exactly what it means there.

CIN checker
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the Send your work tab by Tuesday, 29 December at 11:59 pm India time.

The task: build a CIN checker
Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:

Valid or not (and if not, exactly what is wrong)
Company or LLP
Listed or unlisted
State
Year of incorporation
Company type (public, private, one-person company, government company, …)
Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).


Design counts as much as the code. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

How clear and pleasant it is to use, the first time, with no instructions
Layout, typography, spacing and colour
How it looks and works on a phone as well as on a laptop
What it shows when the input is empty, wrong, or very long
What to send
Live link to the page. It must open for anyone, without signing in.
Code repository. A public GitHub link, with all your code pushed.
Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.
Without the AI chats and the video, the project is not reviewed.

The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.


We’d like to hear the story of your project:

What you built. Open the page and use it, the way a customer would.
The decisions you made. What did you choose, and why? What did you decide against?
How you steered the AI. What did you ask for, and where did you have to change its direction?
What the AI got wrong. Show us a real example.
How you fixed it. How did you notice, and what did you do?
Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

If you read from a script, we can’t take your project forward, because we can’t tell what you understand.

The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

What we look at
Does it work? We’ll paste in tricky numbers.
Is it well designed? Would a first-time visitor understand it and enjoy it?
How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
Do you understand what you built? Can you explain it simply? can you explain this how to do
Ganesh, this is a web development take-home assignment from FileSure. They want to test not only your coding skills, but also how you use AI, check its output, design a useful webpage, and explain your own work in an interview.

Don't worry if you're a beginner. We can build it step by step using ChatGPT + VS Code + GitHub + a free hosting service.

1. What exactly do you need to build?
Imagine a CA has 50 company identification numbers and wants to check all of them at once.

Your website should look something like this:

FileSure
CIN & LLPIN Checker

Free tool
Verify company identification numbers
Paste CINs or LLPINs below, one per line.

Identification numbers

L17110MH1973PLC019786
AAA-1234
INVALID123

3 entries

Check numbers →

Results
L17110MH1973PLC019786

Valid format
Company · Maharashtra · Incorporated 1973

Listed status: Listed/unlisted indicator encoded in CIN

AAA-1234

Valid format
LLPIN · Other details require verification

INVALID123

Invalid
Reason: Does not match a supported CIN or LLPIN format.

Illustrative design only. Results must be generated by your code, and official registration details must not be claimed without verification.

The user pastes multiple numbers, clicks one button, and sees a separate result for every entry.

Important: A CIN's structure can tell you several things, but it cannot by itself prove that a company currently exists, is active, or is listed on a stock exchange. Your application must distinguish a valid format from verified official records.

2. Understand the CIN format before coding
According to the published CIN structure, a standard CIN contains 21 characters divided into six parts. 

MoSPI
+1

Example: L17110MH1973PLC019786
L
Listing indicator

17110
Industry code

MH
State

1973
Incorporation year

PLC
Company type code

019786
Registration number

CIN part

Meaning

First character

L = listed indicator; U = unlisted indicator

Next 5 digits

Industry classification

Next 2 letters

State or territory code

Next 4 digits

Incorporation year

Next 3 letters

Company classification code

Last 6 digits

Registration number

An LLPIN is a different identifier. Do not try to decode it using the CIN rules. Your program should recognise its expected format separately and report only the details its format actually supports. The official MCA website is the place to verify real company and LLP records.

3. Which technology should you use?
Since this is a three-hour assignment, I recommend keeping the first version simple.

HTML, CSS and JavaScript

Recommended
Create the page, design the interface, validate inputs, decode CIN fields, and show errors. No backend is necessary for basic format checking.

GitHub

Store your source code in a public repository and maintain the ai-chats folder.

GitHub Pages

Host the finished static website for free so anyone can open it.

Useful links: VS Code, GitHub, GitHub Pages documentation.

4. Build it step by step in VS Code
Follow this order. Don't start by asking AI to create everything without checking it.

Create your project folder

Create a folder called cin-checker. Open it in VS Code.

Create these files:

cin-checker/

index.html

style.css

script.js

ai-chats/

Ask ChatGPT to build the first version

Use the following prompt in your project conversation. It gives the AI specific requirements instead of just asking for a generic website.

PROMPT TO USE

You are a senior frontend developer and product designer. Help me build a polished CIN and LLPIN Checker for Indian company professionals using HTML, CSS and vanilla JavaScript.

Requirements:

Accept multiple CINs and LLPINs, one per line.

Trim whitespace, handle blank lines and duplicate inputs, and validate every entry separately.

Decode the 21-character CIN into listing indicator, five-digit industry code, state code, incorporation year, company-type code and six-digit registration number.

Support common company-type codes and Indian state/territory codes, based on researched references.

Validate LLPIN separately. Research its actual format before implementing it.

Clearly distinguish format validity from official company existence and current listing/status verification.

Show precise validation errors, helpful empty states, loading/error states where applicable, and a friendly message for very long input.

Include a responsive, professional interface with accessible colours, clear typography, mobile-friendly results, a copy-results button and a clear-all button.

Use semantic HTML, clean CSS and readable JavaScript.

Do not fabricate company data, API responses or verification results.

Give me complete code for each file separately and explain the important functions so I can defend the project in an interview.

Include test cases for valid-looking inputs, malformed inputs, unsupported state/type codes, boundary years, duplicates, empty input and large input.

Start by explaining the data format and implementation plan. Then build and test the application in stages.

Implement the validation logic

Your JavaScript should split the input into lines, validate each line, and extract the CIN fields by their character positions. Make sure the state and company-type mappings are based on researched data rather than assumptions.

For invalid inputs, show exact reasons such as incorrect length, invalid first character, non-numeric industry code, invalid year, or malformed registration number.

Be careful: a 21-character string can still be a nonexistent CIN. Without a trusted data source, label it “Format valid — not verified against MCA records”, not “Company verified.”

Design and test the page

Open index.html in your browser, or use the VS Code Live Server extension.

Test at least these cases:

Empty input.

One correctly structured CIN.

Multiple CINs and LLPINs together.

A number with a missing character.

An invalid state code or unsupported company-type code.

Duplicate entries and extra spaces.

Hundreds of lines of input.

A narrow mobile screen.

Fix errors before deployment.

5. Publish it online for free
Once your page works locally:

Sign in to GitHub and create a public repository named cin-checker.

Upload or push your HTML, CSS and JavaScript files to the repository.
Open the repository's Settings → Pages section.

Choose deployment from the main branch and the root folder, then save.

Wait for deployment and open the published URL. Test it in an incognito window and on your phone.
Your live URL will generally resemble https://your-username.github.io/cin-checker/. Use the actual URL GitHub provides; don't submit an example URL.

Official instructions: Deploy a site with GitHub Pages.

6. Don't forget the AI chat exports
This is a required part of FileSure's assessment, not an optional extra.

Use a chat-export browser extension to export your actual, complete AI conversations to Markdown (.md).

Put the original exports inside the ai-chats folder in your repository.

Open each exported file and confirm your prompts, the AI responses, and any corrections are present in full.

Include the share links to your AI conversations in the submission.

Do not ask an AI to recreate the conversation from memory or submit a rewritten transcript instead of the original export.

Include only the genuine conversations you used for the project, following FileSure's instructions.

7. Prepare the five-minute demonstration
They explicitly do not want you to read an AI-written script. Instead, practise showing these things naturally:

Open the live website and demonstrate a normal input.

Show an invalid input and explain the error message.

Explain how your code extracts the CIN fields.

Describe one design or technical decision you made.

Demonstrate a real mistake you discovered in the AI-generated code and how you corrected it.

Explain the difference between validating a format and verifying a company's official records.

You should be able to explain every important function in your own code because they may ask you to modify it live in the next interview round.

8. Your three-hour plan
0–25 min

Research the formats and plan the UI
25–90 min

Build the page and validation logic
90–125 min

Style the UI and test edge cases
125–150 min

Push to GitHub and deploy
150–180 min

Export AI chats and record your demo
My recommendation is to prioritise a working, well-designed application over unnecessary advanced features. Do not claim live MCA verification unless you have actually implemented and tested a reliable data source.

Ganesh, let's start with Step 1. Are you already comfortable using VS Code and GitHub, or should I guide you from creating the folder and files, one step at a time?


Context window full
Start a new chat with an automatic summary of this conversation, or upgrade to continue here with more context available in every chat.



