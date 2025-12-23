import React, { useState, useEffect, useRef } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { Send, Thermometer, Droplets, Wind, Sun, AlertTriangle, MoreVertical, FileText } from 'lucide-react';
import { ChatMessage } from '../types';
import { streamAgriChat } from '../services/geminiService';

// Mock Data
const yieldData = [
  { month: 'Jan', corn: 400, wheat: 240, water: 2400 },
  { month: 'Feb', corn: 300, wheat: 139, water: 2210 },
  { month: 'Mar', corn: 200, wheat: 980, water: 2290 },
  { month: 'Apr', corn: 278, wheat: 390, water: 2000 },
  { month: 'May', corn: 189, wheat: 480, water: 2181 },
  { month: 'Jun', corn: 239, wheat: 380, water: 2500 },
  { month: 'Jul', corn: 349, wheat: 430, water: 2100 },
];

const alerts = [
    { id: 1, type: 'warning', text: 'Low moisture detected in Sector 7' },
    { id: 2, type: 'info', text: 'Drone survey completed: 100% coverage' },
];

const Dashboard: React.FC = () => {
  // Chat State
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'model', text: 'Hello! I am AeroAI. I can analyze your crop data, suggest irrigation schedules, or interpret drone imagery. How can I help today?', timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const modelMsgId = (Date.now() + 1).toString();
    setMessages(prev => [...prev, { id: modelMsgId, role: 'model', text: '', timestamp: new Date() }]);

    // Prepare history for API
    const history = messages.map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }]
    }));

    try {
        const stream = streamAgriChat(history, userMsg.text);
        let accumulatedText = "";

        for await (const chunk of stream) {
            accumulatedText += chunk;
            setMessages(prev => 
                prev.map(msg => 
                    msg.id === modelMsgId ? { ...msg, text: accumulatedText } : msg
                )
            );
        }
    } catch (err) {
        console.error("Chat error", err);
    } finally {
        setIsTyping(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Farm Overview</h1>
            <p className="text-slate-500">Welcome back, Anderson Farm HQ</p>
          </div>
          <div className="flex items-center gap-2 mt-4 md:mt-0 bg-white p-2 rounded-lg border border-slate-200 shadow-sm">
            <span className="flex items-center text-sm font-medium text-slate-600 px-2">
                <Sun className="w-4 h-4 text-orange-400 mr-2" />
                24°C Sunny
            </span>
             <div className="h-4 w-px bg-slate-200"></div>
             <span className="flex items-center text-sm font-medium text-slate-600 px-2">
                <Droplets className="w-4 h-4 text-sky-500 mr-2" />
                Humidity 45%
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Charts Area */}
          <div className="lg:col-span-2 space-y-8">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
               <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-500">Total Yield (Est)</p>
                            <h3 className="text-2xl font-bold text-slate-900 mt-1">1,240 <span className="text-sm font-normal text-slate-500">tons</span></h3>
                        </div>
                        <div className="bg-emerald-100 p-3 rounded-lg">
                            <FileText className="w-6 h-6 text-emerald-600" />
                        </div>
                    </div>
                    <div className="mt-4 flex items-center text-sm">
                        <span className="text-emerald-600 font-medium flex items-center">
                            +12.5%
                        </span>
                        <span className="text-slate-400 ml-2">vs last season</span>
                    </div>
               </div>
               
               <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-500">Soil Moisture</p>
                            <h3 className="text-2xl font-bold text-slate-900 mt-1">62% <span className="text-sm font-normal text-slate-500">avg</span></h3>
                        </div>
                        <div className="bg-sky-100 p-3 rounded-lg">
                            <Droplets className="w-6 h-6 text-sky-600" />
                        </div>
                    </div>
                    <div className="mt-4 flex items-center text-sm">
                        <span className="text-sky-600 font-medium flex items-center">
                            Optimal
                        </span>
                        <span className="text-slate-400 ml-2">across 8 sectors</span>
                    </div>
               </div>

                <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-500">Wind Speed</p>
                            <h3 className="text-2xl font-bold text-slate-900 mt-1">14 <span className="text-sm font-normal text-slate-500">km/h</span></h3>
                        </div>
                        <div className="bg-indigo-100 p-3 rounded-lg">
                            <Wind className="w-6 h-6 text-indigo-600" />
                        </div>
                    </div>
                    <div className="mt-4 flex items-center text-sm">
                        <span className="text-orange-500 font-medium flex items-center">
                            Moderate
                        </span>
                        <span className="text-slate-400 ml-2">Drone flight safe</span>
                    </div>
               </div>
            </div>

            {/* Main Chart */}
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                 <h2 className="text-lg font-bold text-slate-900">Yield vs. Water Usage</h2>
                 <button className="text-slate-400 hover:text-slate-600">
                    <MoreVertical className="w-5 h-5" />
                 </button>
              </div>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={yieldData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorCorn" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorWater" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Area type="monotone" dataKey="corn" stroke="#10b981" fillOpacity={1} fill="url(#colorCorn)" strokeWidth={2} name="Crop Yield" />
                    <Area type="monotone" dataKey="water" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorWater)" strokeWidth={2} name="Water Usage (L)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

             <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
                 <h2 className="text-lg font-bold text-slate-900 mb-6">Sector Comparisons</h2>
                 <div className="h-[250px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={yieldData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                            <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                            <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{ borderRadius: '8px', border: 'none' }} />
                            <Legend />
                            <Bar dataKey="wheat" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Wheat Output" />
                            <Bar dataKey="corn" fill="#10b981" radius={[4, 4, 0, 0]} name="Corn Output" />
                        </BarChart>
                    </ResponsiveContainer>
                 </div>
             </div>
          </div>

          {/* Sidebar - AI & Alerts */}
          <div className="space-y-8">
            
            {/* Alerts */}
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                    <h3 className="font-semibold text-slate-800">System Alerts</h3>
                </div>
                <div className="p-4 space-y-3">
                    {alerts.map(alert => (
                        <div key={alert.id} className={`flex items-start p-3 rounded-lg ${alert.type === 'warning' ? 'bg-amber-50 text-amber-800' : 'bg-blue-50 text-blue-800'}`}>
                            <AlertTriangle className={`w-5 h-5 mr-3 shrink-0 ${alert.type === 'warning' ? 'text-amber-500' : 'text-blue-500'}`} />
                            <span className="text-sm font-medium">{alert.text}</span>
                        </div>
                    ))}
                    <button className="w-full mt-2 text-sm text-slate-500 hover:text-emerald-600 font-medium">View all notifications</button>
                </div>
            </div>

            {/* AI Chat Interface */}
            <div className="bg-white rounded-xl border border-slate-100 shadow-lg flex flex-col h-[600px] overflow-hidden">
                <div className="p-4 bg-gradient-to-r from-emerald-600 to-sky-600 text-white flex justify-between items-center">
                    <div className="flex items-center">
                        <div className="w-2 h-2 rounded-full bg-green-300 animate-pulse mr-2"></div>
                        <h3 className="font-semibold">AeroAI Advisor</h3>
                    </div>
                </div>
                
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 scrollbar-hide">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${
                                msg.role === 'user' 
                                ? 'bg-emerald-600 text-white rounded-br-none shadow-md shadow-emerald-100' 
                                : 'bg-white text-slate-700 border border-slate-200 rounded-bl-none shadow-sm'
                            }`}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    {isTyping && (
                         <div className="flex justify-start">
                            <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-bl-none">
                                <div className="flex space-x-1">
                                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div className="p-4 bg-white border-t border-slate-100">
                    <div className="flex items-center space-x-2">
                        <input 
                            type="text" 
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Ask about crop health..." 
                            className="flex-1 border border-slate-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                        />
                        <button 
                            onClick={handleSend}
                            disabled={!input.trim() || isTyping}
                            className="p-2 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            <Send className="w-4 h-4" />
                        </button>
                    </div>
                    <div className="mt-2 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                        <button onClick={() => setInput("Summarize soil NPK levels")} className="text-xs px-2 py-1 bg-slate-100 text-slate-600 rounded-md hover:bg-slate-200 whitespace-nowrap">Soil NPK</button>
                        <button onClick={() => setInput("Weather forecast for Sector 4")} className="text-xs px-2 py-1 bg-slate-100 text-slate-600 rounded-md hover:bg-slate-200 whitespace-nowrap">Weather</button>
                        <button onClick={() => setInput("Analyze recent drone imagery")} className="text-xs px-2 py-1 bg-slate-100 text-slate-600 rounded-md hover:bg-slate-200 whitespace-nowrap">Drone Data</button>
                    </div>
                </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;