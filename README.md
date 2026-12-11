# HealthTech Solutions

## Overview

HealthTech Solutions is a modern healthcare technology company website designed to showcase innovative digital solutions that improve patient care, streamline healthcare operations, and enhance communication between medical professionals and patients.

This website provides visitors with information about our services, company mission, and healthcare technology solutions while offering an interactive AI-powered assistant to answer questions and guide users through the platform.

---

## Features

- Responsive design for desktop, tablet, and mobile devices
- Modern user interface built with Tailwind CSS
- AI-powered healthcare assistant
- Company information and mission statement
- Healthcare technology service showcase
- Contact and support information
- Easy-to-navigate layout
- Professional branding and design

---

## Technologies Used

- HTML5
- Tailwind CSS
- JavaScript (ES6)
- Fetch API
- Render (Backend Proxy)
- Gemini API
- GitHub Pages

---

## Pages

### Home

Introduces HealthTech Solutions and highlights our commitment to improving healthcare through technology.

### Services

Displays healthcare solutions offered by the company, including:

- Telehealth Systems
- Electronic Health Record (EHR) Integration
- Patient Management Software
- Healthcare Data Analytics
- AI Healthcare Assistance

### AI Assistant

Allows users to interact with an AI-powered healthcare business assistant that answers questions about company services and healthcare technology solutions.

### Contact

Provides users with company contact information and support resources.

---

## How the AI Assistant Works

1. Users enter a question on the website.
2. The website sends the question to a secure backend proxy hosted on Render.
3. The proxy adds the private API key stored in environment variables.
4. The proxy sends the request to Gemini.
5. Gemini generates a response.
6. The response is returned to the website and displayed to the user.

### Security

The Gemini API key is securely stored as a Render environment variable and is never exposed in:

- Client-side JavaScript
- HTML files
- GitHub repositories
- Browser developer tools

This helps protect sensitive credentials while allowing secure AI integration.

---

## Future Improvements

- Patient portal integration
- Appointment scheduling system
- Online telehealth consultations
- Healthcare provider dashboard
- Advanced AI healthcare recommendations
- Secure user authentication

---

## Mission Statement

At HealthTech Solutions, our mission is to bridge the gap between healthcare and technology by providing innovative digital tools that improve patient outcomes, increase efficiency, and make healthcare more accessible for everyone.

---

## Author

Created by Jenna as part of a web development and business technology project.

---

## License

This project is intended for educational and portfolio purposes.
