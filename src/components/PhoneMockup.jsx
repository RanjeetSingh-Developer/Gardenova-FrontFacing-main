import { motion } from "framer-motion";
import {
  Droplets,
  Sun,
  Leaf,
  Sparkles,
  Bell,
  Camera,
  Search,
  Brain,
  ShoppingCart,
  Users,
} from "lucide-react";

export default function PhoneMockup({ variant = "dashboard" }) {
  return (
    <div className="phone">
      <div className="phone-screen">
        <span className="notch" />
        {variant === "dashboard" && <Dashboard />}
        {variant === "vision" && <Vision />}
        {variant === "tracker" && <Tracker />}
        {variant === "library" && <Library />}
        {variant === "plan" && <Plan />}
        {variant === "diagnosis" && <Diagnosis />}
        {variant === "setup" && <Setup />}
        {variant === "plant" && <PlantDetail />}
        {variant === "login" && <LoginScreen />}
        {variant === "report" && <ReportScreen />}
        {variant === "professionals" && <ProfessionalsScreen />}
        {variant === "home" && <HomeScreen />}
      </div>
    </div>
  );
}

function Status() {
  return (
    <div className="phone-status">
      <span>9:41</span>
      <span className="sig">
        <i style={{ height: 5 }} />
        <i style={{ height: 7 }} />
        <i style={{ height: 9 }} />
      </span>
    </div>
  );
}

function Dashboard() {
  return (
    <>
      <Status />
      <div className="phone-h d-flex justify-content-between align-items-center">
        <div>
          <small>Good morning, Priya</small>
          <h6>Your Garden Today</h6>
        </div>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 999,
            background: "linear-gradient(135deg, #1c5e30, #5cb56c)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
          }}
        >
          <Bell size={16} />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="app-card-hero"
      >
        <span className="label">
          <Sparkles size={11} /> AI Daily Plan
        </span>
        <p className="msg">
          3 plants need water · 1 needs sun · perfect day for pruning.
        </p>
        <div className="pills">
          <span>28°C Sunny</span>
          <span>Soil OK</span>
        </div>
      </motion.div>

      <PlantRow
        name="Monstera Deliciosa"
        meta="Water in 2h"
        Icon={Droplets}
        bg="#e8f1fc"
        color="#1d6ed9"
        fill="78%"
      />
      <PlantRow
        name="Snake Plant"
        meta="Sunlight 4h"
        Icon={Sun}
        bg="#fff3da"
        color="#c98a00"
        fill="62%"
      />
      <PlantRow
        name="Tulsi"
        meta="Healthy & growing"
        Icon={Leaf}
        bg="#e1f1e2"
        color="#1c5e30"
        fill="90%"
      />

      <div className="phone-tabbar">
        <span className="active">
          <Leaf size={14} />
        </span>
        <Camera size={14} />
        <Droplets size={14} />
        <Sparkles size={14} />
        <Bell size={14} />
      </div>
    </>
  );
}

function Diagnosis() {
  const items = [
    { Icon: Brain, title: "Smart Analysis", body: "Our AI analyzes your needs to provide tailored solutions." },
    { Icon: ShoppingCart, title: "Product Recommendations", body: "Discover the best products for your specific space." },
    { Icon: Users, title: "Professional Connections", body: "Connect with vetted professionals in your area." },
  ];

  return (
    <>
      <Status />
      <div className="phone-h text-center">
        <small>Identify a Plant and Design My Garden</small>
        <h6>Identify a Plant and Design My Garden</h6>
        <p style={{ margin: "0.35rem 0 0", fontSize: "0.62rem", color: "#5a6b5f" }}>
          Answer a few questions and get a personalized garden plan.
        </p>
      </div>
      <div style={{ margin: "0.75rem 1.25rem", display: "grid", gap: "0.45rem" }}>
        {items.map((item) => (
          <div
            key={item.title}
            style={{
              display: "flex",
              gap: "0.55rem",
              alignItems: "center",
              padding: "0.55rem",
              borderRadius: 14,
              background: "#edf7ef",
              border: "1px solid #d7eadb",
            }}
          >
            <span
              style={{
                width: 30,
                height: 30,
                borderRadius: 999,
                background: "linear-gradient(135deg, #1c5e30, #7ec926)",
                color: "#fff",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <item.Icon size={14} />
            </span>
            <div>
              <p style={{ margin: 0, fontSize: "0.68rem", fontWeight: 700, color: "#0a2a14" }}>{item.title}</p>
              <p style={{ margin: 0, fontSize: "0.58rem", color: "#4a5d50" }}>{item.body}</p>
            </div>
          </div>
        ))}
      </div>
      <motion.div
        style={{
          margin: "0.75rem 1.25rem 0.45rem",
          textAlign: "center",
          padding: "0.6rem",
          borderRadius: 999,
          background: "linear-gradient(135deg, #1c5e30, #2f9a4d 60%, #7ec926)",
          color: "#fff",
          fontSize: "0.78rem",
          fontWeight: 700,
        }}
      >
        Start Diagnosis
      </motion.div>
      <div
        style={{
          margin: "0 1.25rem 1rem",
          textAlign: "center",
          padding: "0.55rem",
          borderRadius: 999,
          border: "1px solid #1c5e30",
          color: "#1c5e30",
          fontSize: "0.75rem",
          fontWeight: 700,
          background: "#fff",
        }}
      >
        Login
      </div>
    </>
  );
}

function Setup() {
  const options = ["Home Garden", "Apartment Balcony", "Corporate Outdoor Area"];

  return (
    <>
      <Status />
      <motion.div style={{ margin: "0.75rem 1.25rem 0", fontSize: "0.62rem", color: "#1c5e30", fontWeight: 700 }}>
        20% completed
      </motion.div>
      <div
        style={{
          margin: "0.35rem 1.25rem 0",
          height: 6,
          borderRadius: 999,
          background: "#e1f1e2",
          overflow: "hidden",
        }}
      >
        <span style={{ display: "block", width: "20%", height: "100%", background: "#2f9a4d" }} />
      </div>
      <div className="phone-h">
        <h6>Which Space Do You Want To Transform?</h6>
      </div>
      <div style={{ margin: "0.75rem 1.25rem", display: "grid", gap: "0.45rem" }}>
        {options.map((option, index) => (
          <div
            key={option}
            style={{
              padding: "0.55rem 0.7rem",
              borderRadius: 12,
              border: `1px solid ${index === 0 ? "#2f9a4d" : "#d7eadb"}`,
              background: index === 0 ? "#edf7ef" : "#fff",
              fontSize: "0.68rem",
              fontWeight: 600,
              color: "#0a2a14",
            }}
          >
            {option}
          </div>
        ))}
      </div>
      <div
        style={{
          margin: "auto 1.25rem 1rem",
          textAlign: "center",
          padding: "0.6rem",
          borderRadius: 999,
          background: "linear-gradient(135deg, #1c5e30, #7ec926)",
          color: "#fff",
          fontSize: "0.78rem",
          fontWeight: 700,
        }}
      >
        Continue
      </div>
    </>
  );
}

function PlantDetail() {
  return (
    <>
      <div style={{ height: 120, background: "linear-gradient(135deg, #d8ead8, #8bc48b)" }} />
      <div style={{ padding: "0.9rem 1.25rem" }}>
        <h6 style={{ margin: 0, fontSize: "0.95rem" }}>Golden Pothos</h6>
        <p style={{ margin: "0.15rem 0 0.6rem", fontSize: "0.65rem", color: "#6a7a6f" }}>Money plant</p>
        <p style={{ margin: 0, fontSize: "0.62rem", color: "#4a5d50", lineHeight: 1.5 }}>
          A resilient trailing plant that thrives in bright indirect light and regular watering.
        </p>
        <div
          style={{
            marginTop: "0.75rem",
            padding: "0.55rem",
            borderRadius: 12,
            background: "#edf7ef",
            fontSize: "0.62rem",
            fontWeight: 700,
            color: "#1c5e30",
          }}
        >
          Watering Reminders · Every 7 Days
        </div>
        <div
          style={{
            marginTop: "0.75rem",
            textAlign: "center",
            padding: "0.6rem",
            borderRadius: 999,
            background: "#2f9a4d",
            color: "#fff",
            fontSize: "0.75rem",
            fontWeight: 700,
          }}
        >
          Add Plant
        </div>
      </div>
    </>
  );
}

function LoginScreen() {
  return (
    <>
      <div className="phone-h text-center">
        <h6>Login Account</h6>
        <p style={{ margin: 0, fontSize: "0.62rem", color: "#6a7a6f" }}>Login an account to explore our app.</p>
      </div>
      <div style={{ margin: "0.75rem 1.25rem", display: "grid", gap: "0.45rem" }}>
        {["Enter your email", "Enter your password"].map((field) => (
          <motion.div
            key={field}
            style={{
              padding: "0.55rem 0.7rem",
              borderRadius: 12,
              background: "#f3f6f3",
              fontSize: "0.65rem",
              color: "#8a968d",
            }}
          >
            {field}
          </motion.div>
        ))}
      </div>
      <div
        style={{
          margin: "0.75rem 1.25rem 0",
          textAlign: "center",
          padding: "0.6rem",
          borderRadius: 999,
          background: "#2f9a4d",
          color: "#fff",
          fontSize: "0.75rem",
          fontWeight: 700,
        }}
      >
        Login
      </div>
    </>
  );
}

function ReportScreen() {
  return (
    <>
      <Status />
      <div className="phone-h">
        <h6>Report</h6>
      </div>
      <div
        style={{
          margin: "0.75rem 1.25rem",
          padding: "0.75rem",
          borderRadius: 16,
          background: "linear-gradient(135deg, #1c5e30, #2f9a4d)",
          color: "#fff",
        }}
      >
        <p style={{ margin: 0, fontSize: "0.62rem", fontWeight: 700 }}>Soil Analysis</p>
        <p style={{ margin: "0.35rem 0 0", fontSize: "0.58rem" }}>Organic 23% · Clay 35% · Sand 27% · Silt 15%</p>
      </div>
      <motion.div style={{ margin: "0.75rem 1.25rem", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.35rem" }}>
        {["Smart Watering", "Light Control", "Temperature"].map((label) => (
          <div
            key={label}
            style={{
              padding: "0.45rem",
              borderRadius: 12,
              background: "#edf7ef",
              fontSize: "0.55rem",
              fontWeight: 700,
              color: "#1c5e30",
              textAlign: "center",
            }}
          >
            {label}
          </div>
        ))}
      </motion.div>
    </>
  );
}

function ProfessionalsScreen() {
  return (
    <>
      <Status />
      <div className="phone-h">
        <h6>Recommended Professionals</h6>
      </div>
      {["Estúdio Alex Hanazaki", "Greenform Studio"].map((name, index) => (
        <div
          key={name}
          style={{
            margin: "0.55rem 1.25rem",
            padding: "0.55rem",
            borderRadius: 14,
            background: "#fff",
            border: "1px solid #e1f1e2",
          }}
        >
          <div style={{ height: 56, borderRadius: 10, background: "linear-gradient(135deg, #d8ead8, #8bc48b)" }} />
          <p style={{ margin: "0.45rem 0 0.1rem", fontSize: "0.68rem", fontWeight: 700 }}>{name}</p>
          <p style={{ margin: 0, fontSize: "0.58rem", color: "#6a7a6f" }}>Minimalist luxury landscape design</p>
          <div
            style={{
              marginTop: "0.45rem",
              textAlign: "center",
              padding: "0.45rem",
              borderRadius: 999,
              background: index === 0 ? "#2f9a4d" : "transparent",
              border: index === 0 ? "none" : "1px solid #2f9a4d",
              color: index === 0 ? "#fff" : "#2f9a4d",
              fontSize: "0.62rem",
              fontWeight: 700,
            }}
          >
            {index === 0 ? "Selected" : "Select"}
          </div>
        </div>
      ))}
    </>
  );
}

function HomeScreen() {
  return (
    <>
      <Status />
      <div className="phone-h">
        <small>Hi, Aspen</small>
        <h6>Good Morning</h6>
      </div>
      <div style={{ margin: "0.75rem 1.25rem" }}>
        <h6 style={{ margin: 0, fontSize: "0.85rem" }}>Add your first plant</h6>
        <p style={{ margin: "0.2rem 0 0.6rem", fontSize: "0.6rem", color: "#6a7a6f" }}>
          Search for common name, scientific name or variety of your plant.
        </p>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.35rem",
            padding: "0.45rem 0.65rem",
            borderRadius: 999,
            background: "#f3f6f3",
            fontSize: "0.62rem",
            color: "#8a968d",
          }}
        >
          <Search size={12} /> Search Plants
        </div>
      </div>
      <div style={{ margin: "0 1.25rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.45rem" }}>
        {["Golden Pothos", "Snake Plant"].map((name) => (
          <div key={name} style={{ padding: "0.45rem", borderRadius: 12, background: "#fff", border: "1px solid #e1f1e2" }}>
            <motion.div style={{ height: 52, borderRadius: 10, background: "linear-gradient(135deg, #d8ead8, #8bc48b)" }} />
            <p style={{ margin: "0.35rem 0 0", fontSize: "0.62rem", fontWeight: 700 }}>{name}</p>
          </div>
        ))}
      </div>
    </>
  );
}

function PlantRow({ name, meta, Icon, bg, color, fill }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -6 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="plant-row"
    >
      <span className="pico" style={{ background: bg, color }}>
        <Icon size={16} />
      </span>
      <div className="flex-grow-1">
        <p className="pname">{name}</p>
        <p className="pmeta">{meta}</p>
      </div>
      <span className="pbar">
        <i style={{ width: fill }} />
      </span>
    </motion.div>
  );
}

function Vision() {
  return (
    <>
      <Status />
      <div className="phone-h">
        <small>AI Garden Vision</small>
        <h6>Your Balcony, Reimagined</h6>
      </div>
      <div className="app-vision">
        <span className="v-badge">AI Preview</span>
        <span className="v-score">Score 92/100</span>
        <svg viewBox="0 0 200 140" style={{ width: "100%", height: "100%" }}>
          <defs>
            <radialGradient id="sun-g" cx="80%" cy="20%" r="40%">
              <stop offset="0" stopColor="#fff8d6" stopOpacity="0.85" />
              <stop offset="1" stopColor="#fff8d6" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="200" height="140" fill="url(#sun-g)" />
          <path
            d="M0 110 Q50 80 100 100 T200 95 V140 H0Z"
            fill="#0e3a1e"
            opacity="0.75"
          />
          <circle cx="40" cy="95" r="14" fill="#144a25" />
          <circle cx="60" cy="100" r="10" fill="#267a3e" />
          <circle cx="155" cy="92" r="18" fill="#0e3a1e" />
          <rect x="80" y="80" width="40" height="30" rx="4" fill="#8e5b2a" />
          <circle cx="100" cy="76" r="14" fill="#2f9a4d" />
        </svg>
      </div>

      <div
        className="d-flex gap-2 mx-3 mt-3"
        style={{ marginLeft: "1.25rem", marginRight: "1.25rem" }}
      >
        {["Sun 6h", "Climate ✓", "Easy"].map((t) => (
          <div
            key={t}
            style={{
              flex: 1,
              textAlign: "center",
              padding: "0.4rem 0",
              background: "#fff",
              border: "1px solid #e1f1e2",
              borderRadius: 12,
              fontSize: "0.62rem",
              fontWeight: 700,
              color: "#144a25",
            }}
          >
            {t}
          </div>
        ))}
      </div>

      <div
        style={{
          margin: "0.75rem 1.25rem 0",
          background: "#fff",
          border: "1px solid #e1f1e2",
          borderRadius: 14,
          padding: "0.6rem",
        }}
      >
        <p
          style={{
            fontSize: "0.7rem",
            fontWeight: 700,
            color: "#0a2a14",
            margin: 0,
          }}
        >
          Recommended Plants
        </p>
        <div className="d-flex flex-wrap gap-1 mt-2">
          {["Tulsi", "Aloe", "Mint", "Pothos"].map((p) => (
            <span
              key={p}
              style={{
                fontSize: "0.62rem",
                background: "#f0f8f0",
                color: "#144a25",
                padding: "0.15rem 0.5rem",
                borderRadius: 999,
                fontWeight: 600,
              }}
            >
              {p}
            </span>
          ))}
        </div>
      </div>

      <div
        style={{
          margin: "auto 1.25rem 1rem",
          textAlign: "center",
          padding: "0.6rem",
          borderRadius: 999,
          background:
            "linear-gradient(135deg, #1c5e30, #2f9a4d 60%, #7ec926)",
          color: "#fff",
          fontSize: "0.78rem",
          fontWeight: 700,
        }}
      >
        Build This Garden
      </div>
    </>
  );
}

function Tracker() {
  const plants = [
    { n: "Tulsi", d: "2d ago", h: 92 },
    { n: "Aloe Vera", d: "1d ago", h: 78 },
    { n: "Pothos", d: "3d ago", h: 88 },
    { n: "Mint", d: "Today", h: 95 },
  ];
  return (
    <>
      <Status />
      <div className="phone-h">
        <small>Plant Tracker</small>
        <h6>14 Plants Thriving</h6>
      </div>
      <div
        className="d-grid mt-3"
        style={{
          margin: "0.75rem 1.25rem 0",
          gridTemplateColumns: "1fr 1fr",
          gap: "0.6rem",
        }}
      >
        {plants.map((p) => (
          <div
            key={p.n}
            style={{
              background: "#fff",
              border: "1px solid #e1f1e2",
              borderRadius: 14,
              padding: "0.55rem",
            }}
          >
            <div
              style={{
                background: "#f0f8f0",
                borderRadius: 10,
                height: 54,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Leaf color="#267a3e" size={22} />
            </div>
            <p
              style={{
                margin: "0.4rem 0 0.1rem",
                fontSize: "0.7rem",
                fontWeight: 700,
                color: "#0a2a14",
              }}
            >
              {p.n}
            </p>
            <p style={{ margin: 0, fontSize: "0.58rem", color: "#1c5e30" }}>
              Watered {p.d}
            </p>
            <div
              style={{
                marginTop: 4,
                height: 5,
                background: "#e1f1e2",
                borderRadius: 999,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${p.h}%`,
                  height: "100%",
                  background:
                    "linear-gradient(90deg, #2f9a4d, #7ec926)",
                }}
              />
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          margin: "auto 1.25rem 1rem",
          background: "#e1f1e2",
          borderRadius: 14,
          padding: "0.65rem",
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: "0.6rem",
            fontWeight: 700,
            color: "#1c5e30",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
          }}
        >
          Next reminder
        </p>
        <p
          style={{
            margin: 0,
            fontSize: "0.78rem",
            color: "#0a2a14",
            fontWeight: 700,
          }}
        >
          Water Aloe Vera in 2 hours
        </p>
      </div>
    </>
  );
}

function Library() {
  const items = ["Monstera", "Aloe", "Tulsi", "Pothos", "Mint", "Rose"];
  return (
    <>
      <Status />
      <div className="phone-h">
        <small>Plant Library</small>
        <h6>200+ Species</h6>
        <div
          style={{
            marginTop: "0.5rem",
            display: "flex",
            alignItems: "center",
            gap: "0.4rem",
            padding: "0.5rem 0.7rem",
            border: "1px solid #e1f1e2",
            background: "#fff",
            borderRadius: 999,
            fontSize: "0.7rem",
            color: "#1c5e30",
          }}
        >
          <Search size={12} /> Search 200+ plants
        </div>
      </div>
      <div
        style={{
          margin: "0.75rem 1.25rem 0",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "0.5rem",
        }}
      >
        {items.map((it) => (
          <div
            key={it}
            style={{
              background: "#fff",
              border: "1px solid #e1f1e2",
              borderRadius: 14,
              padding: "0.5rem",
            }}
          >
            <div
              style={{
                height: 56,
                background:
                  "linear-gradient(135deg, #e1f1e2, rgba(155,219,70,0.4))",
                borderRadius: 10,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Leaf color="#1c5e30" size={22} />
            </div>
            <p
              style={{
                margin: "0.4rem 0 0.1rem",
                fontSize: "0.7rem",
                fontWeight: 700,
                color: "#0a2a14",
              }}
            >
              {it}
            </p>
            <p style={{ margin: 0, fontSize: "0.58rem", color: "#1c5e30" }}>
              Beginner • Indoor
            </p>
          </div>
        ))}
      </div>
    </>
  );
}

function Plan() {
  return (
    <>
      <Status />
      <div className="phone-h">
        <small>AI Garden Plan</small>
        <h6>Your Layout</h6>
      </div>
      <div
        style={{
          margin: "0.75rem 1.25rem 0",
          height: 170,
          borderRadius: 16,
          overflow: "hidden",
          border: "1px solid #e1f1e2",
          background: "#ece8da",
        }}
      >
        <svg viewBox="0 0 200 130" style={{ width: "100%", height: "100%" }}>
          <rect width="200" height="130" fill="#f6f3ea" />
          <path d="M10 110 H190 V120 H10Z" fill="#d6c9a3" />
          <circle cx="40" cy="40" r="16" fill="#2f9a4d" />
          <circle cx="80" cy="60" r="20" fill="#144a25" />
          <circle cx="130" cy="35" r="14" fill="#7ec926" />
          <circle cx="160" cy="70" r="18" fill="#1c5e30" />
          <rect x="20" y="85" width="160" height="6" rx="3" fill="#a98a55" />
          <text x="40" y="44" fontSize="6" fill="#fff" textAnchor="middle">
            Tulsi
          </text>
          <text x="80" y="64" fontSize="6" fill="#fff" textAnchor="middle">
            Aloe
          </text>
          <text x="130" y="38" fontSize="6" fill="#0a2a14" textAnchor="middle">
            Mint
          </text>
          <text x="160" y="74" fontSize="6" fill="#fff" textAnchor="middle">
            Pothos
          </text>
        </svg>
      </div>
      <div
        style={{
          margin: "0.75rem 1.25rem 0",
          display: "flex",
          flexDirection: "column",
          gap: "0.4rem",
        }}
      >
        {[
          { t: "Step 1", d: "Prepare soil bed" },
          { t: "Step 2", d: "Place 4 plants per layout" },
          { t: "Step 3", d: "Set watering schedule" },
        ].map((s) => (
          <div
            key={s.t}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.45rem 0.7rem",
              background: "#fff",
              border: "1px solid #e1f1e2",
              borderRadius: 12,
            }}
          >
            <span
              style={{
                background:
                  "linear-gradient(135deg, #1c5e30, #7ec926)",
                color: "#fff",
                fontSize: "0.55rem",
                fontWeight: 800,
                padding: "0.15rem 0.45rem",
                borderRadius: 999,
              }}
            >
              {s.t}
            </span>
            <span style={{ fontSize: "0.7rem", color: "#0a2a14" }}>{s.d}</span>
          </div>
        ))}
      </div>
    </>
  );
}

