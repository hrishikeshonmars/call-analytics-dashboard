# 📊 Call Analytics Dashboard (React + TypeScript + Supabase)

## Overview
A React + TypeScript dashboard inspired by [superbryn.com](https://superbryn.com), built to visualize call analytics for voice agents.  
Users can modify chart data after logging in with an email — values are saved in **Supabase** and reloaded on return.


## ✨ Features
- Styled with **TailwindCSS** for a clean, minimal UI  
- **Recharts** used for data visualization  
- **Supabase** integration for persistent user-specific data  
- Editable chart data with overwrite confirmation  
- Fully responsive & cloud-hosted  


## 🧩 Functionality Flow
1. User enters their email → fetched from Supabase  
2. Dashboard displays analytics charts with dummy data  
3. User updates data (e.g., call counts, durations)  
4. Data is stored in Supabase under the user’s email  
5. On revisit, previous data is loaded and confirmed before overwrite  


## 🧠 Tech Stack
- React + TypeScript  
- Recharts  
- TailwindCSS  
- Supabase DB  


## ▶️ Run Locally
```bash
git clone https://github.com/hrishikeshonmars/call-analytics-dashboard
cd call-analytics-dashboard
npm install
npm start
Then open http://localhost:3000
```

## ☁️ Deployed App
Live URL:
```
🔗 https://call-analytics-dashboard-dusky.vercel.app/
```

## 🧑‍💻 Author
Hrishikesh K. A  
Full-Stack Developer
