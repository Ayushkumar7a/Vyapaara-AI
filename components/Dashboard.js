"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  TrendingUp,
  Users,
  ShoppingBag,
  DollarSign,
  Brain,
  ArrowRight,
  LogOut,
  Sparkles,
  RefreshCw,
  Send,
  Zap,
  CheckCircle,
  X,
} from "lucide-react";
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  limit,
} from "firebase/firestore";
import { db } from "../lib/firebase";

export default function Dashboard({ user, onSignOut, onBackToLanding, isDemo = false }) {
  const [askInput, setAskInput] = useState("");
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "ai",
      text: "Hello! I am your Vyapaara AI Co-pilot. Ask me anything about your store's performance, forecast predictions, or marketing automation.",
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [activeMetric, setActiveMetric] = useState("revenue");
  const [campaignName, setCampaignName] = useState("");
  const [campaignStatus, setCampaignStatus] = useState("");
  const [campaignType, setCampaignType] = useState("email"); // email, facebook, sms
  const [generatedCampaignCopy, setGeneratedCampaignCopy] = useState("");
  const [showCampaignModal, setShowCampaignModal] = useState(false);

  const [storeData, setStoreData] = useState({
    revenueValue: 24580,
    revenueChange: "+12.4%",
    revenueData: [12000, 15000, 13500, 18000, 21000, 24580],
    trafficValue: 12840,
    trafficChange: "+8.2%",
    trafficData: [8000, 9500, 10200, 11000, 11500, 12840],
    ordersValue: 342,
    ordersChange: "+18.1%",
    ordersData: [180, 220, 210, 260, 310, 342],
  });

  const messagesEndRef = useRef(null);

  // Auto-scroll to the bottom of the chat when a new message is sent
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const metrics = {
    revenue: {
      label: "Monthly Revenue",
      value: `$${storeData.revenueValue.toLocaleString()}`,
      change: storeData.revenueChange,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
      data: storeData.revenueData,
      months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    },
    traffic: {
      label: "Store Traffic",
      value: storeData.trafficValue.toLocaleString(),
      change: storeData.trafficChange,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      data: storeData.trafficData,
      months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    },
    orders: {
      label: "Total Orders",
      value: storeData.ordersValue.toLocaleString(),
      change: storeData.ordersChange,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
      data: storeData.ordersData,
      months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    },
  };

  const aiInsights = [
    {
      id: 1,
      title: "Inventory Alert",
      desc: "Smart Assistant: Your best-selling item 'Wireless Headphones' is projected to go out of stock in 4 days. Restock recommended.",
      type: "warning",
    },
    {
      id: 2,
      title: "Pricing Optimization",
      desc: "Revenue Model: Lowering the price of 'Bluetooth Speaker' by 5% is projected to increase overall sales volume by 25% this weekend.",
      type: "success",
    },
    {
      id: 3,
      title: "Traffic Opportunity",
      desc: "Marketing Co-pilot: Store traffic peaks on Friday nights between 7-9 PM. Setting up a flash sale campaign will boost checkout rates.",
      type: "info",
    },
  ];

  // 1. Real-time Firestore Sync for metrics
  useEffect(() => {
    if (isDemo || !user?.email) return;

    const storeDocRef = doc(db, "stores", user.email);

    const unsubscribe = onSnapshot(storeDocRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data();
        setStoreData((prev) => ({
          ...prev,
          revenueValue: data.revenueValue ?? prev.revenueValue,
          revenueData: data.revenueData ?? prev.revenueData,
          trafficValue: data.trafficValue ?? prev.trafficValue,
          ordersValue: data.ordersValue ?? prev.ordersValue,
          ordersData: data.ordersData ?? prev.ordersData,
        }));
      } else {
        // Seed default document in Firestore
        setDoc(storeDocRef, {
          revenueValue: 24580,
          revenueData: [12000, 15000, 13500, 18000, 21000, 24580],
          trafficValue: 12840,
          ordersValue: 342,
          ordersData: [180, 220, 210, 260, 310, 342],
        });
      }
    });

    return () => unsubscribe();
  }, [user?.email, isDemo]);

  // 2. Real-time Firestore Sync for Chat History
  useEffect(() => {
    if (isDemo || !user?.email) return;

    const storeDocRef = doc(db, "stores", user.email);
    const chatCollectionRef = collection(storeDocRef, "chats");
    const q = query(chatCollectionRef, orderBy("timestamp", "asc"), limit(50));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const dbMessages = [];
      snapshot.forEach((doc) => {
        dbMessages.push({
          id: doc.id,
          ...doc.data(),
        });
      });

      if (dbMessages.length > 0) {
        setMessages(dbMessages);
      }
    });

    return () => unsubscribe();
  }, [user?.email, isDemo]);

  // 3. Simulate order event
  const handleSimulateSale = async () => {
    const saleAmount = Math.floor(Math.random() * 100) + 50; // Random sale between $50 and $150
    
    if (isDemo) {
      setStoreData((prev) => {
        const updatedOrdersData = [...prev.ordersData];
        updatedOrdersData[updatedOrdersData.length - 1] += 1;
        const updatedRevenueData = [...prev.revenueData];
        updatedRevenueData[updatedRevenueData.length - 1] += saleAmount;
        return {
          ...prev,
          revenueValue: prev.revenueValue + saleAmount,
          ordersValue: prev.ordersValue + 1,
          revenueData: updatedRevenueData,
          ordersData: updatedOrdersData,
        };
      });
      return;
    }

    try {
      const storeDocRef = doc(db, "stores", user.email);
      const updatedOrdersData = [...storeData.ordersData];
      updatedOrdersData[updatedOrdersData.length - 1] += 1;
      const updatedRevenueData = [...storeData.revenueData];
      updatedRevenueData[updatedRevenueData.length - 1] += saleAmount;

      await updateDoc(storeDocRef, {
        revenueValue: storeData.revenueValue + saleAmount,
        ordersValue: storeData.ordersValue + 1,
        revenueData: updatedRevenueData,
        ordersData: updatedOrdersData,
      });
    } catch (err) {
      console.error("Failed to simulate sale in Firestore:", err);
    }
  };

  // 4. Live Ask Co-pilot Handler
  const handleAskCoPilot = async (e) => {
    e.preventDefault();
    const promptText = askInput.trim();
    if (!promptText) return;

    const userMessage = {
      sender: "user",
      text: promptText,
      timestamp: new Date().toISOString(),
    };

    setAskInput("");
    setIsTyping(true);

    if (isDemo) {
      setMessages((prev) => [...prev, { id: Date.now(), ...userMessage }]);
    } else if (user?.email) {
      try {
        const storeDocRef = doc(db, "stores", user.email);
        await addDoc(collection(storeDocRef, "chats"), userMessage);
      } catch (err) {
        console.error("Error writing user chat to Firestore:", err);
      }
    }

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: promptText,
          history: messages.slice(-10),
        }),
      });

      const data = await response.json();
      const aiMessage = {
        sender: "ai",
        text: response.ok && data.success ? data.text : `❌ Error: ${data.error || "Could not retrieve response from AI Co-pilot."}`,
        timestamp: new Date().toISOString(),
      };

      if (isDemo) {
        setMessages((prev) => [...prev, { id: Date.now() + 1, ...aiMessage }]);
      } else if (user?.email) {
        const storeDocRef = doc(db, "stores", user.email);
        await addDoc(collection(storeDocRef, "chats"), aiMessage);
      }
    } catch (err) {
      console.error("Co-pilot chat fetch error:", err);
      const errorMessage = {
        sender: "ai",
        text: "❌ A connection error occurred. Please verify your server connection.",
        timestamp: new Date().toISOString(),
      };

      if (isDemo) {
        setMessages((prev) => [...prev, { id: Date.now() + 1, ...errorMessage }]);
      } else if (user?.email) {
        const storeDocRef = doc(db, "stores", user.email);
        await addDoc(collection(storeDocRef, "chats"), errorMessage);
      }
    } finally {
      setIsTyping(false);
    }
  };

  // 5. Campaign Creation Handler
  const handleCreateCampaign = async (e) => {
    e.preventDefault();
    if (!campaignName.trim()) return;

    setCampaignStatus("creating");
    setGeneratedCampaignCopy("");

    try {
      const response = await fetch("/api/campaign", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          campaignName,
          campaignType,
        }),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setCampaignStatus("success");
        setGeneratedCampaignCopy(data.copy);
        setShowCampaignModal(true);
        setCampaignName("");
      } else {
        setCampaignStatus("error");
        alert(data.error || "Failed to generate campaign.");
      }
    } catch (err) {
      console.error("Campaign creation error:", err);
      setCampaignStatus("error");
      alert("A connection error occurred. Please verify your server connection.");
    } finally {
      setTimeout(() => {
        setCampaignStatus("");
      }, 3000);
    }
  };

  const maxVal = Math.max(...metrics[activeMetric].data);

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans">
      {/* Top Navbar */}
      <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-30 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center text-white font-bold">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
            Vyapaara Co-pilot
          </span>
          {isDemo ? (
            <span className="text-xs bg-purple-500/20 text-purple-400 border border-purple-500/30 px-2 py-0.5 rounded-full font-semibold">
              Demo Mode
            </span>
          ) : (
            <span className="text-xs bg-green-500/20 text-green-400 border border-green-500/30 px-2.5 py-0.5 rounded-full font-semibold flex items-center space-x-1.5 shadow-sm">
              <span className="w-1.5 h-1.5 bg-green-450 rounded-full animate-pulse"></span>
              <span>Live Account</span>
            </span>
          )}
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={onBackToLanding}
            className="text-xs font-semibold text-zinc-400 hover:text-white px-3 py-1.5 rounded-lg hover:bg-zinc-900 transition-all"
          >
            Landing Page
          </button>
          <div className="h-6 w-px bg-zinc-800"></div>
          <div className="flex items-center space-x-3">
            <img
              src={user?.picture || "https://api.dicebear.com/7.x/bottts/svg"}
              alt="avatar"
              className="w-8 h-8 rounded-full border border-purple-500"
            />
            <div className="hidden sm:block text-left">
              <p className="text-xs font-bold">{user?.name || "Demo User"}</p>
              <p className="text-[10px] text-zinc-400">{user?.email}</p>
            </div>
            <button
              onClick={onSignOut}
              className="p-1.5 text-zinc-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Welcome Banner */}
        <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-900/40 to-indigo-900/40 border border-purple-500/20 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-64 h-64 bg-purple-500/10 rounded-full filter blur-3xl -z-10"></div>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
                Welcome back, {user?.name || "Partner"}! <Sparkles className="w-5 h-5 text-purple-400" />
              </h2>
              <p className="text-sm text-zinc-300 max-w-2xl">
                Here is your real-time business forecast and campaign co-pilot performance dashboard. All system modules are online and monitoring live metrics.
              </p>
            </div>
            <button
              onClick={handleSimulateSale}
              className="px-4 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white rounded-xl font-bold text-xs shadow-md transition-all hover:scale-105 flex items-center gap-2"
            >
              <Zap className="w-4 h-4 animate-bounce" />
              Simulate Store Sale
            </button>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Metrics & Chart */}
          <div className="lg:col-span-2 space-y-6">
            {/* Metric Cards */}
            <div className="grid sm:grid-cols-3 gap-4">
              {Object.entries(metrics).map(([key, item]) => {
                const isActive = activeMetric === key;
                return (
                  <button
                    key={key}
                    onClick={() => setActiveMetric(key)}
                    className={`p-5 rounded-2xl border text-left transition-all ${
                      isActive
                        ? "bg-zinc-900 border-purple-500/50 shadow-lg shadow-purple-500/5"
                        : "bg-zinc-900/50 border-zinc-800 hover:border-zinc-700"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <span className="text-xs text-zinc-400 font-semibold">{item.label}</span>
                      <span className={`text-xs font-bold ${item.color}`}>{item.change}</span>
                    </div>
                    <div className="text-2xl font-extrabold">{item.value}</div>
                    <div className="text-[10px] text-zinc-500 mt-2">
                      Click to view analytics chart
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Custom Interactive HTML Chart */}
            <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-bold text-sm text-zinc-400">
                    {metrics[activeMetric].label} Trend
                  </h3>
                  <p className="text-2xl font-bold">{metrics[activeMetric].value}</p>
                </div>
                <span className="text-xs bg-zinc-800 text-zinc-400 px-3 py-1 rounded-full font-semibold">
                  Last 6 Months
                </span>
              </div>

              {/* Chart Bar Visualization */}
              <div className="h-48 flex items-end justify-between gap-4 pt-4 border-b border-zinc-800 px-2">
                {metrics[activeMetric].data.map((val, idx) => {
                  const percentage = (val / maxVal) * 100;
                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center group relative h-full justify-end">
                      {/* Tooltip */}
                      <div className="absolute bottom-full mb-2 bg-zinc-950 text-xs border border-zinc-800 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                        {activeMetric === "revenue" ? `$${val}` : val}
                      </div>
                      {/* Bar */}
                      <div
                        style={{ height: `${percentage}%` }}
                        className="w-full bg-gradient-to-t from-purple-600 to-indigo-500 rounded-t-lg group-hover:from-purple-500 group-hover:to-pink-500 transition-all duration-500 shadow-md shadow-purple-500/10"
                      ></div>
                      {/* Month label */}
                      <span className="text-xs text-zinc-500 mt-2 font-medium">
                        {metrics[activeMetric].months[idx]}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column - AI Chat Co-pilot */}
          <div className="space-y-6">
            {/* AI Co-pilot Chat Console */}
            <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 flex flex-col h-[348px]">
              <div className="flex items-center space-x-2 pb-4 border-b border-zinc-800 mb-4">
                <Brain className="w-5 h-5 text-purple-400" />
                <h3 className="font-bold text-sm">Ask Vyapaara AI</h3>
              </div>

              {/* Message Screen */}
              <div className="flex-1 overflow-y-auto space-y-3 pr-1 text-sm scrollbar-thin">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${
                      msg.sender === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`p-3 rounded-2xl max-w-[85%] text-xs leading-relaxed ${
                        msg.sender === "user"
                          ? "bg-purple-600 text-white rounded-br-none"
                          : "bg-zinc-800 text-zinc-300 rounded-bl-none border border-zinc-700"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="text-[10px] text-zinc-500 flex items-center gap-1.5 animate-pulse pl-1">
                    <RefreshCw className="w-3 h-3 animate-spin text-purple-400" />
                    Co-pilot is reading store metrics...
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Send Form */}
              <form onSubmit={handleAskCoPilot} className="mt-4 flex gap-2">
                <input
                  type="text"
                  value={askInput}
                  onChange={(e) => setAskInput(e.target.value)}
                  placeholder="e.g. forecast my revenue..."
                  className="flex-1 px-4 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500"
                />
                <button
                  type="submit"
                  className="p-2.5 bg-purple-600 hover:bg-purple-700 rounded-xl transition-all flex items-center justify-center"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Panel - Automation & Campaign Control */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* AI Insights Feed */}
          <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-4">
            <h3 className="font-bold text-sm flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400 animate-bounce" /> Real-time AI Co-pilot Insights
            </h3>
            <div className="space-y-3">
              {aiInsights.map((insight) => (
                <div
                  key={insight.id}
                  className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-zinc-300 flex items-start gap-3"
                >
                  <div className="w-2 h-2 rounded-full bg-purple-500 mt-1.5 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-bold text-zinc-100 mb-0.5">{insight.title}</h4>
                    <p className="leading-relaxed">{insight.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Launch Campaign Automation Panel */}
          <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-sm flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-purple-400" /> Start AI Campaign Campaign
              </h3>
              <p className="text-xs text-zinc-400 mb-4">
                Deploy an AI-generated newsletter campaign targeted to your most valuable customer segments automatically.
              </p>
            </div>

            <form onSubmit={handleCreateCampaign} className="space-y-3">
              <input
                type="text"
                value={campaignName}
                onChange={(e) => setCampaignName(e.target.value)}
                placeholder="e.g. Summer VIP Offer"
                className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500"
                disabled={campaignStatus === "creating"}
                required
              />
              <select
                value={campaignType}
                onChange={(e) => setCampaignType(e.target.value)}
                className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
                disabled={campaignStatus === "creating"}
              >
                <option value="email">📧 Email Newsletter Blast</option>
                <option value="facebook">📱 Facebook/Instagram Ad Copy</option>
                <option value="sms">💬 SMS/WhatsApp Alert Copy</option>
              </select>
              <button
                type="submit"
                className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                disabled={campaignStatus === "creating" || campaignStatus === "success"}
              >
                {campaignStatus === "creating" ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Generating Campaign Copy...
                  </>
                ) : campaignStatus === "success" ? (
                  <>
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    Campaign Generated Successfully!
                  </>
                ) : (
                  <>
                    Generate Campaign Copy
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </main>

      {/* Campaign Copy Modal */}
      {showCampaignModal && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 max-w-lg w-full rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-sm flex items-center gap-2 text-white">
                <Sparkles className="w-4 h-4 text-purple-400" /> Generated Campaign Copy
              </h3>
              <button
                onClick={() => setShowCampaignModal(false)}
                className="p-1 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-zinc-400">
              Copy and paste this AI-generated copy into your newsletter software or social ads manager:
            </p>
            <textarea
              readOnly
              value={generatedCampaignCopy}
              className="w-full h-64 p-4 bg-zinc-950 border border-zinc-800 rounded-xl text-xs font-mono text-zinc-200 focus:outline-none resize-none"
            />
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(generatedCampaignCopy);
                  alert("Copied to clipboard!");
                }}
                className="px-4 py-2.5 bg-purple-600 hover:bg-purple-750 text-white rounded-xl text-xs font-bold transition-all shadow-md"
              >
                Copy to Clipboard
              </button>
              <button
                onClick={() => setShowCampaignModal(false)}
                className="px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-xl text-xs font-bold transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
