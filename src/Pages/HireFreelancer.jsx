import React, { useState } from "react";
import CollaborationTools from "../components/CollaborationTools";
import axios from "axios";

function HireFreelancer() {
  const [selected, setSelected] = useState(null); 
  const [activeTab, setActiveTab] = useState("Overview");

  const checkoutHandler = async (amount) => {
    const { data: { key } } = await axios.get("http://localhost:5000/api/getkey");

    const { data: { order } } = await axios.post("http://localhost:5000/api/checkout", {
      amount
    });

    const options = {
      key,
      amount: order.amount,
      currency: "INR",
      name: "FreelanceHub",
      description: "Freelancer Hiring Payment",
      order_id: order.id,
      handler: async function (response) {
        await axios.post("http://localhost:5000/api/payment/verify", {
          razorpay_order_id: response.razorpay_order_id,
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_signature: response.razorpay_signature
        });

        alert("Payment Successful!");
      },
      theme: { color: "#8B5CF6" },
    };

    const razor = new window.Razorpay(options);
    razor.open();
  };

  const freelancers = [
  {
    id: "fr_001",
    name: "Alex Johnson",
    title: "Full Stack Developer & UI/UX Designer",
    location: "San Francisco, CA",
    rating: 4.9,
    reviewsCount: 127,
    amount: 7500,
    availability: "Available",
    experienceYears: 6,
    responseTime: "2 hours",
    projectsCompleted: 89,
    photo: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=400",
    bio: "Passionate full-stack developer with 6+ years of experience building scalable web applications. I specialize in React, Node.js, and modern web technologies. I love creating beautiful, functional user experiences that solve real problems.",
    skills: ["React.js", "Node.js", "TypeScript", "Python", "MongoDB", "PostgreSQL", "AWS", "Docker"],
    portfolio: [
      { id: "p1", title: "E-commerce Platform", subtitle: "React + Node.js full-stack solution", tech: ["React", "Node.js", "Stripe"], client: "TechCorp", date: "2024", image: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?w=600" },
      { id: "p2", title: "SaaS Dashboard", subtitle: "Data analytics dashboard", tech: ["Vue", "D3.js"], client: "DataInsights", date: "2023", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600" }
    ],
    reviews: [
      { id: "r1", author: "Sarah Chen", rating: 5, text: "Excellent and reliable developer!" },
      { id: "r2", author: "Michael Rodriguez", rating: 5, text: "Clean UI and well-structured code!" }
    ],
    languages: [{ name: "English", level: "Native" }, { name: "Spanish", level: "Conversational" }],
    education: [{ degree: "B.Sc. Computer Science", school: "Stanford University", year: "2018" }],
    certifications: ["AWS Developer", "MongoDB Certified Developer"],
    demoSessions: [{ sessionId: "ds_001", title: "Live Project Demo" }],
    
  },

  {
    id: "fr_002",
    name: "Sophia Martinez",
    title: "Creative Director & Graphic Designer",
    location: "Remote • Madrid, ES",
    rating: 4.8,
    reviewsCount: 98,
    amount: 65000,
    availability: "20-30 hrs/week",
    experienceYears: 8,
    responseTime: "3 hours",
    projectsCompleted: 120,
    photo: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=400",
    bio: "Award-winning creative designer specializing in branding, UI/UX, and illustration. I help companies visually communicate their brand identity through clean and memorable designs.",
    skills: ["Adobe Photoshop", "Illustrator", "Figma", "After Effects", "UI/UX", "Branding", "Motion Graphics"],
    portfolio: [
      { id: "p1", title: "Brand Identity for CoffeeCo", subtitle: "Logo + packaging", tech: ["Illustrator", "Figma"], client: "CoffeeCo", date: "2023", image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=600" },
      { id: "p2", title: "Mobile App UI", subtitle: "Fitness app interface", tech: ["Figma"], client: "FitLife", date: "2024", image: "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?w=600" }
    ],
    reviews: [
      { id: "r1", author: "Designify", rating: 5, text: "Super creative and responsive!" },
      { id: "r2", author: "PixelPro", rating: 4.8, text: "Delivered top-quality visuals!" }
    ],
    languages: [{ name: "English", level: "Fluent" }, { name: "Spanish", level: "Native" }],
    education: [{ degree: "B.A. Graphic Design", school: "Universidad Complutense de Madrid", year: "2016" }],
    certifications: ["Adobe Creative Expert", "Google UX Design"],
    demoSessions: [{
    sessionId: "fr_002",
    title: "Live Collaboration Session"
  }]
  },

  {
    id: "fr_003",
    name: "Arjun Mehta",
    title: "AI Engineer & Data Scientist",
    location: "Bengaluru, IN",
    rating: 5.0,
    reviewsCount: 110,
    amount: 85000,
    availability: "Full-time",
    experienceYears: 6,
    responseTime: "1 hour",
    projectsCompleted: 92,
    photo: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=400",
    bio: "Machine Learning engineer with deep expertise in NLP, computer vision, and generative AI. Experienced in building scalable AI systems and deploying models in production.",
    skills: ["Python", "TensorFlow", "PyTorch", "OpenAI API", "LangChain", "AWS Sagemaker", "MLOps"],
    portfolio: [
      { id: "p1", title: "AI Chatbot", subtitle: "Custom OpenAI GPT-4 integration", client: "SmartTalk", image: "https://images.unsplash.com/photo-1581090700227-1e37b190418e?w=600" },
      { id: "p2", title: "Image Recognition Model", subtitle: "Object detection for retail", client: "RetailVision", image: "https://images.unsplash.com/photo-1542831371-d531d36971e6?w=600" }
    ],
    reviews: [
      { id: "r1", author: "TechNova", rating: 5, text: "Delivered a top-performing AI model ahead of time!" },
      { id: "r2", author: "AIWorks", rating: 5, text: "Brilliant ML expertise and documentation." }
    ],
    languages: [{ name: "English", level: "Fluent" }, { name: "Hindi", level: "Native" }],
    education: [{ degree: "M.Tech AI & Data Science", school: "IIT Bombay", year: "2019" }],
    certifications: ["TensorFlow Developer", "AWS ML Engineer", "DeepLearning.AI NLP"],
    demoSessions: [{
    sessionId: "fr_003",
    title: "Live Collaboration Session"
  }]
  },

  {
    id: "fr_004",
    name: "Liam Carter",
    title: "Digital Marketing Strategist",
    location: "Toronto, CA",
    rating: 4.7,
    reviewsCount: 76,
    amount: 10000,
    availability: "25 hrs/week",
    experienceYears: 5,
    responseTime: "4 hours",
    projectsCompleted: 70,
    photo: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400",
    bio: "Marketing strategist focused on brand growth, SEO optimization, and social media advertising. I create high-converting campaigns to drive measurable results.",
    skills: ["SEO", "Google Ads", "Content Marketing", "Social Media Strategy", "Analytics"],
    portfolio: [
      { id: "p1", title: "SEO for Startup", subtitle: "Organic growth strategy", client: "BrightTech", image: "https://images.unsplash.com/photo-1508830524289-0adcbe822b40?w=600" },
      { id: "p2", title: "Social Media Campaign", subtitle: "Boosted engagement 3x", client: "GreenLeaf", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600" }
    ],
    reviews: [
      { id: "r1", author: "GrowCorp", rating: 4.8, text: "ROI improved drastically!" },
      { id: "r2", author: "Brandify", rating: 5, text: "Strategic and creative marketer!" }
    ],
    languages: [{ name: "English", level: "Native" }],
    education: [{ degree: "MBA Marketing", school: "University of Toronto", year: "2019" }],
    certifications: ["Google Ads Certified", "HubSpot Inbound Marketing"],
    demoSessions: [ {
    sessionId: "fr_004",
    title: "Live Collaboration Session"
  }]
  },

  {
    id: "fr_005",
    name: "Emma Brooks",
    title: "Copywriter & Content Strategist",
    location: "London, UK",
    rating: 4.9,
    reviewsCount: 95,
    amount: 50000,
    availability: "Part-time",
    experienceYears: 7,
    responseTime: "5 hours",
    projectsCompleted: 150,
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
    bio: "Creative copywriter with 7 years of experience crafting brand stories and SEO-friendly content. I’ve written for SaaS, lifestyle, and B2B companies globally.",
    skills: ["Copywriting", "Content Strategy", "SEO", "Storytelling", "Editing"],
    portfolio: [
      { id: "p1", title: "Tech Blog Writing", subtitle: "SEO-optimized blog series", client: "SoftCore", image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600" }
    ],
    reviews: [{ id: "r1", author: "Inspire Media", rating: 5, text: "Superb writing quality and voice!" }],
    languages: [{ name: "English", level: "Native" }],
    education: [{ degree: "B.A. English Literature", school: "University of Oxford", year: "2017" }],
    certifications: ["Content Marketing Certified", "SEO Specialist"],
    demoSessions: [ {
    sessionId: "fr_005",
    title: "Live Collaboration Session"
  }]
  },


    {
      id: "fr_009",
      name: "Hannah Lee",
      title: "HR Consultant & Recruiter",
      location: "Singapore",
      rating: 4.7,
      reviewsCount: 88,
      amount: 5500,
      availability: "20-30 hrs/week",
      experienceYears: 7,
      responseTime: "2 hours",
      projectsCompleted: 80,
      photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
      bio: "Human Resources professional focused on hiring strategy, employee engagement, and leadership development.",
    skills: ["Recruitment", "Training", "Employee Relations", "HR Analytics"],
    portfolio:  [
      { id: "p1", title: "SEO for Startup", subtitle: "Organic growth strategy", client: "BrightTech", image: "https://images.unsplash.com/photo-1508830524289-0adcbe822b40?w=600" },
      { id: "p2", title: "Social Media Campaign", subtitle: "Boosted engagement 3x", client: "GreenLeaf", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600" }
    ],
    reviews: [
      { id: "r1", author: "GrowCorp", rating: 4.8, text: "ROI improved drastically!" },
      { id: "r2", author: "Brandify", rating: 5, text: "Strategic and creative marketer!" }
    ],
    languages: [{ name: "English", level: "Native" }],
    education: [{ degree: "MBA Marketing", school: "University of Toronto", year: "2019" }],
    certifications: ["Google Ads Certified", "HubSpot Inbound Marketing"],
    demoSessions: [ {
    sessionId: "fr_009",

    title: "Live Collaboration Session"
    }
      ],
    },
  ];

  // ===============================
  // LIST PAGE
  // ===============================
  if (!selected) {
    return (
      <div className="p-10 text-white bg-gray-900 min-h-screen">
        <h1 className="text-3xl font-bold mb-8">Hire Top Freelancers</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {freelancers.map((f) => (
            <div key={f.id} className="bg-gray-800 p-6 rounded-2xl border border-gray-700">
              <div className="flex gap-6">
                <img src={f.photo} className="w-28 h-28 rounded-xl object-cover" />

                <div>
                  <h2 className="text-xl font-bold">{f.name}</h2>
                  <p className="text-pink-400">{f.title}</p>
                  <p className="text-gray-400 text-sm">{f.location}</p>

                  <div className="text-sm mt-2">
                    ★ {f.rating} ({f.reviewsCount})
                  </div>

                  <p className="mt-3 text-gray-300">{f.bio}</p>

                  <div className="mt-4 flex gap-3">
                    <button
                      onClick={() => setSelected(f)}
                      className="px-5 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg"
                    >
                      View Details
                    </button>

                    <button
                      onClick={() => checkoutHandler(f.amount)}
                      className="px-5 py-2 bg-gradient-to-r from-pink-500 to-violet-600 rounded-lg"
                    >
                      Hire for ₹{f.amount}
                    </button>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ===============================
  // DETAILS PAGE
  // ===============================
  return (
    <div className="p-10 text-white bg-gray-900 min-h-screen">
      <button
        onClick={() => setSelected(null)}
        className="mb-5 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg"
      >
        ← Back
      </button>

     <div className="flex gap-6">
        <img src={selected.photo} className="w-32 h-32 rounded-xl object-cover" />
        <div>
          <h1 className="text-3xl font-bold">{selected.name}</h1>
          <p className="text-pink-400">{selected.title}</p>
          <p className="text-gray-300">{selected.location}</p>
        </div>
      </div>

      {/* TABS */}
      <DetailTabs active={activeTab} onChange={setActiveTab} />

      {/* SECTIONS - FIXED ✔ */}
      <div className="mt-6">
        {activeTab === "Overview" && <DetailOverview f={selected} />}
        {activeTab === "Portfolio" && <DetailPortfolio f={selected} />}
        {activeTab === "Reviews" && <DetailReviews f={selected} />}
        {activeTab === "Languages" && <DetailLanguages f={selected} />}
        {activeTab === "Education" && <DetailEducation f={selected} />}
        {activeTab === "Certifications" && <DetailCertifications f={selected} />}
        {activeTab === "Demo Sessions" && <DetailDemoSessions f={selected} />}
      </div>

      

      <button
        onClick={() => checkoutHandler(selected.amount)}
        className="mt-6 px-6 py-3 bg-gradient-to-r from-pink-500 to-violet-600 rounded-lg"
      >
        Hire for ₹{selected.amount}
      </button>
    </div>
  );
}



// ===============================
// TABS COMPONENT
// ===============================
function DetailTabs({ active, onChange }) {
  const items = ["Overview", "Portfolio", "Reviews", "Languages", "Education", "Certifications","Demo Sessions"];
  return (
    <div className="flex flex-wrap gap-2 mt-6">
      {items.map((it) => (
        <button
          key={it}
          onClick={() => onChange(it)}
          className={`px-4 py-2 rounded-lg text-sm ${active === it ? 'bg-pink-500 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
        >
          {it}
        </button>
      ))}
    </div>
  );
}



// ===============================
// OVERVIEW SECTION
// ===============================
function DetailOverview({ f }) {
  return (
    <div className="bg-gray-900/60 p-6 rounded-xl border border-gray-800 text-gray-300 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <h3 className="text-xl font-semibold text-white">About</h3>
          <p className="mt-2">{f.bio}</p>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-800">
              <div className="text-gray-400 text-sm">Rate</div>
              <div className="text-white font-semibold">${f.hourlyRate}/hr</div>
            </div>
            <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-800">
              <div className="text-gray-400 text-sm">Availability</div>
              <div className="text-white font-semibold">{f.availability}</div>
            </div>
            <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-800">
              <div className="text-gray-400 text-sm">Response time</div>
              <div className="text-white font-semibold">{f.responseTime ?? "—"}</div>
            </div>
            <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-800">
              <div className="text-gray-400 text-sm">Projects completed</div>
              <div className="text-white font-semibold">{f.projectsCompleted ?? "—"}</div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-800">
            <div className="text-gray-400 text-sm">Location</div>
            <div className="text-white font-semibold">{f.location}</div>
          </div>
          <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-800">
            <div className="text-gray-400 text-sm">Rating</div>
            <div className="text-white font-semibold">★ {f.rating} ({f.reviewsCount})</div>
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-lg text-white font-semibold">Top skills</h4>
        <div className="mt-2 flex flex-wrap gap-2">
          {f.skills?.map((s) => (
            <span key={s} className="px-3 py-1 rounded-full text-sm bg-gray-800 text-gray-200 border border-gray-700">{s}</span>
          ))}
        </div>
      </div>
    </div>
  );
}





// ===============================
// DEMO SESSIONS SECTION
// ===============================

function DetailDemoSessions({ f }) {
  if (!f.demoSessions?.length)
    return (
      <div className="text-gray-300">
        No demo sessions available.
      </div>
    );

  return (
    <div className="bg-gray-900/60 p-6 rounded-xl border border-gray-800 text-gray-300">
      <h3 className="text-xl font-semibold text-white mb-4">
        Demo Sessions
      </h3>

      {f.demoSessions.map((session) => (
        <div
          key={session.sessionId}
          className="mb-4 bg-gray-800/50 p-4 rounded-lg border border-gray-700"
        >
          <p className="text-white font-medium">{session.title}</p>

          {/* Render CollaborationTools component here */}
          <CollaborationTools
            sessionId={session.sessionId}
            freelancerId={f.id}
          />
        </div>
      ))}
    </div>
  );
}

function DetailPortfolio({ f }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {f.portfolio?.length ? f.portfolio.map((p) => (
        <div key={p.id} className="bg-gray-900/60 border border-gray-800 rounded-xl overflow-hidden">
          <img src={p.image} alt={p.title} className="w-full h-44 object-cover" />
          <div className="p-4 text-white">
            <div className="font-semibold">{p.title}</div>
            <div className="text-sm text-gray-300 mt-1">{p.subtitle}</div>
            <div className="text-xs text-gray-400 mt-2">{p.client} • {p.date}</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.tech?.map((t) => <span key={t} className="text-xs px-2 py-1 bg-gray-800 rounded-full border border-gray-700">{t}</span>)}
            </div>
          </div>
        </div>
      )) : <div className="text-gray-300">No portfolio items.</div>}
    </div>
  );
}
function DetailCertifications({ f }) {
  return (
    <div className="space-y-2">
      {f.certifications?.length ? f.certifications.map((c, idx) => (
        <div key={idx} className="bg-gray-900/60 p-3 rounded-lg border border-gray-800 text-gray-300">
          {c}
        </div>
      )) : <div className="text-gray-300">No certifications listed.</div>}
    </div>
  );
}

function DetailReviews({ f }) {
  return (
    <div className="space-y-4">
      {f.reviews?.length ? f.reviews.map((r) => (
        <div key={r.id} className="bg-gray-900/60 border border-gray-800 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-white font-semibold">{r.author}</div>
              <div className="text-xs text-gray-400">{r.date}</div>
            </div>
            <div className="text-yellow-400 font-semibold">★ {r.rating}</div>
          </div>
          <p className="text-gray-300 mt-2">{r.text}</p>
        </div>
      )) : <div className="text-gray-300">No reviews yet.</div>}
    </div>
  );
}

function DetailLanguages({ f }) {
  return (
    <div className="bg-gray-900/60 p-6 rounded-xl border border-gray-800 text-gray-300">
      <div className="flex flex-wrap gap-3">
        {f.languages?.map((l) => (
          <div key={l.name} className="bg-gray-800 px-3 py-2 rounded-lg">
            <div className="text-white font-semibold">{l.name}</div>
            <div className="text-xs text-gray-400">{l.level}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DetailEducation({ f }) {
  return (
    <div className="space-y-3">
      {f.education?.length ? f.education.map((e, idx) => (
        <div key={idx} className="bg-gray-900/60 p-4 rounded-xl border border-gray-800 text-gray-300">
          <div className="font-semibold text-white">{e.degree}</div>
          <div className="text-sm text-gray-400">{e.school} • {e.year}</div>
        </div>
      )) : <div className="text-gray-300">No education listed.</div>}
    </div>
  );
}




export default HireFreelancer;
