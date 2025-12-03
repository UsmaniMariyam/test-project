import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import './Chatbot.css';

interface Message {
  id: string;
  text: string;
  sender: 'bot' | 'user';
  time: string;
  language?: string;
}

const Chatbot: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const { currentLanguage, availableLanguages, changeLanguage, t } = useLanguage();

  // Initial sample messages
  const getWelcomeMessage = (lang: string): string => {
    const welcomeMessages: { [key: string]: string } = {
      en: 'Hello! I\'m MediGuide AI, your healthcare assistant. How can I help you today?',
      hi: 'नमस्ते! मैं MediGuide AI हूं, आपका स्वास्थ्य सहायक। आज मैं आपकी कैसे मदद कर सकता हूं?',
      ta: 'வணக்கம்! நான் MediGuide AI, உங்கள் சுகாதார உதவியாளர். இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?',
      te: 'నమస్కారం! నేను MediGuide AI, మీ ఆరోగ్య సహాయకుడు. ఈరోజు నేను మీకు ఎలా సహాయం చేయగలను?',
      bn: 'হ্যালো! আমি MediGuide AI, আপনার স্বাস্থ্য সহায়ক। আজ আমি আপনাকে কীভাবে সাহায্য করতে পারি?',
      mr: 'नमस्कार! मी MediGuide AI आहे, तुमचा आरोग्य सहाय्यक. आज मी तुम्हाला कशी मदत करू शकतो?',
      gu: 'નમસ્તે! હું MediGuide AI છું, તમારો આરોગ્ય સહાયક. આજે હું તમને કેવી રીતે મદદ કરી શકું?',
      kn: 'ನಮಸ್ಕಾರ! ನಾನು MediGuide AI, ನಿಮ್ಮ ಆರೋಗ್ಯ ಸಹಾಯಕ. ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?',
      ml: 'ഹലോ! ഞാൻ MediGuide AI ആണ്, നിങ്ങളുടെ ആരോഗ്യ സഹായി. ഇന്ന് ഞാൻ നിങ്ങളെ എങ്ങനെ സഹായിക്കും?',
      pa: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ MediGuide AI ਹਾਂ, ਤੁਹਾਡਾ ਸਿਹਤ ਸਹਾਇਕ। ਅੱਜ ਮੈਂ ਤੁਹਾਡੀ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?',
      or: 'ନମସ୍କାର! ମୁଁ MediGuide AI, ଆପଣଙ୍କର ସ୍ୱାସ୍ଥ୍ୟ ସହାୟକ। ଆଜି ମୁଁ ଆପଣଙ୍କୁ କିପରି ସାହାଯ୍ୟ କରିପାରିବି?',
      as: 'নমস্কাৰ! মই MediGuide AI, আপোনাৰ স্বাস্থ্য সহায়ক। আজি মই আপোনাক কেনেকৈ সহায় কৰিব পাৰোঁ?',
    };
    return welcomeMessages[lang] || welcomeMessages['en'];
  };

  const initialMessages: Message[] = [
    {
      id: '1',
      text: getWelcomeMessage(currentLanguage),
      sender: 'bot',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      language: currentLanguage,
    },
  ];

  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Update welcome message when language changes
  useEffect(() => {
    if (messages.length === 1 && messages[0].sender === 'bot') {
      setMessages([{
        id: '1',
        text: getWelcomeMessage(currentLanguage),
        sender: 'bot',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        language: currentLanguage,
      }]);
    }
  }, [currentLanguage]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Initialize speech recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;

      // Map language codes to speech recognition language codes
      const langMap: { [key: string]: string } = {
        en: 'en-IN',
        hi: 'hi-IN',
        ta: 'ta-IN',
        te: 'te-IN',
        bn: 'bn-IN',
        mr: 'mr-IN',
        gu: 'gu-IN',
        kn: 'kn-IN',
        ml: 'ml-IN',
        pa: 'pa-IN',
        or: 'or-IN',
        as: 'as-IN',
      };

      recognitionRef.current.lang = langMap[currentLanguage] || 'en-IN';

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputText(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, [currentLanguage]);

  const handleVoiceInput = () => {
    if (!recognitionRef.current) {
      alert('Voice input is not supported in your browser. Please use Chrome or Edge.');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      time: currentTime,
      language: currentLanguage,
    };

    const botResponses: { [key: string]: string } = {
      en: 'Thank you for your message. I\'m here to help with your health concerns. Please note that I provide general guidance and cannot replace professional medical advice. For emergencies, please call 108.',
      hi: 'आपके संदेश के लिए धन्यवाद। मैं आपकी स्वास्थ्य चिंताओं में मदद के लिए यहां हूं। कृपया ध्यान दें कि मैं सामान्य मार्गदर्शन प्रदान करता हूं और पेशेवर चिकित्सा सलाह की जगह नहीं ले सकता। आपात स्थिति के लिए, कृपया 108 पर कॉल करें।',
      ta: 'உங்கள் செய்திக்கு நன்றி. உங்கள் சுகாதார கவலைகளுக்கு உதவ நான் இங்கே இருக்கிறேன். நான் பொதுவான வழிகாட்டுதலை வழங்குகிறேன் மற்றும் தொழில்முறை மருத்துவ ஆலோசனையை மாற்ற முடியாது என்பதை கவனத்தில் கொள்ளவும். அவசரநிலைகளுக்கு, தயவுசெய்து 108 ஐ அழைக்கவும்.',
      te: 'మీ సందేశానికి ధన్యవాదాలు. మీ ఆరోగ్య సమస్యలకు సహాయం చేయడానికి నేను ఇక్కడ ఉన్నాను. నేను సాధారణ మార్గదర్శకత్వం అందిస్తాను మరియు వృత్తిపరమైన వైద్య సలహాను భర్తీ చేయలేను అని దయచేసి గమనించండి. అత్యవసర పరిస్థితుల కోసం, దయచేసి 108కి కాల్ చేయండి.',
      bn: 'আপনার বার্তার জন্য ধন্যবাদ। আমি আপনার স্বাস্থ্য উদ্বেগে সাহায্য করতে এখানে আছি। দয়া করে মনে রাখবেন যে আমি সাধারণ নির্দেশনা প্রদান করি এবং পেশাদার চিকিৎসা পরামর্শ প্রতিস্থাপন করতে পারি না। জরুরি অবস্থার জন্য, দয়া করে 108 এ কল করুন।',
      mr: 'तुमच्या संदेशाबद्दल धन्यवाद. मी तुमच्या आरोग्य समस्यांमध्ये मदत करण्यासाठी येथे आहे. कृपया लक्षात घ्या की मी सामान्य मार्गदर्शन प्रदान करतो आणि व्यावसायिक वैद्यकीय सल्ल्याची जागा घेऊ शकत नाही. आपत्कालीन परिस्थितीसाठी, कृपया 108 वर कॉल करा।',
      gu: 'તમારા સંદેશ માટે આભાર. હું તમારી આરોગ્ય ચિંતાઓમાં મદદ કરવા માટે અહીં છું. કૃપા કરીને નોંધ લો કે હું સામાન્ય માર્ગદર્શન પ્રદાન કરું છું અને વ્યાવસાયિક તબીબી સલાહનું સ્થાન લઈ શકતો નથી. કટોકટી માટે, કૃપા કરીને 108 પર કૉલ કરો।',
      kn: 'ನಿಮ್ಮ ಸಂದೇಶಕ್ಕೆ ಧನ್ಯವಾದಗಳು. ನಿಮ್ಮ ಆರೋಗ್ಯ ಕಾಳಜಿಗಳಲ್ಲಿ ಸಹಾಯ ಮಾಡಲು ನಾನು ಇಲ್ಲಿದ್ದೇನೆ. ನಾನು ಸಾಮಾನ್ಯ ಮಾರ್ಗದರ್ಶನವನ್ನು ಒದಗಿಸುತ್ತೇನೆ ಮತ್ತು ವೃತ್ತಿಪರ ವೈದ್ಯಕೀಯ ಸಲಹೆಯನ್ನು ಬದಲಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ ಎಂಬುದನ್ನು ದಯವಿಟ್ಟು ಗಮನಿಸಿ. ತುರ್ತು ಪರಿಸ್ಥಿತಿಗಳಿಗಾಗಿ, ದಯವಿಟ್ಟು 108 ಗೆ ಕರೆ ಮಾಡಿ।',
      ml: 'നിങ്ങളുടെ സന്ദേശത്തിന് നന്ദി. നിങ്ങളുടെ ആരോഗ്യ ആശങ്കകളിൽ സഹായിക്കാൻ ഞാൻ ഇവിടെയുണ്ട്. ഞാൻ പൊതുവായ മാർഗനിർദേശം നൽകുന്നു, പ്രൊഫഷണൽ മെഡിക്കൽ ഉപദേശത്തിന് പകരമാവില്ല എന്ന് ദയവായി ശ്രദ്ധിക്കുക. അടിയന്തിര സാഹചര്യങ്ങൾക്ക്, ദയവായി 108 ലേക്ക് വിളിക്കുക।',
      pa: 'Thank you for your message. I am here to help with your health concerns. Please note that I provide general guidance. For emergencies, please call 108.',
      or: 'Thank you for your message. I am here to help with your health concerns. Please note that I provide general guidance. For emergencies, please call 108.',
      as: 'Thank you for your message. I am here to help with your health concerns. Please note that I provide general guidance. For emergencies, please call 108.',
    };

    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      text: botResponses[currentLanguage] || botResponses['en'],
      sender: 'bot',
      time: currentTime,
      language: currentLanguage,
    };

    setMessages(prev => [...prev, userMessage, botMessage]);
    setInputText('');
  };

  const getQuickActions = () => {
    const actions: { [key: string]: any } = {
      en: [
        { icon: '🤒', text: 'Symptom Check', userMessage: 'I have symptoms I\'d like to check', botResponse: 'I can help you understand your symptoms. Please describe what you\'re experiencing, including when symptoms started, severity, and any related symptoms.' },
        { icon: '💊', text: 'Medicine Info', userMessage: 'I need information about a medication', botResponse: 'I can provide general information about medications. Please tell me the medication name and what you\'d like to know.' },
        { icon: '📋', text: 'Health Tips', userMessage: 'Can you give me general health tips?', botResponse: 'Stay Hydrated, eat balanced diet, exercise regularly, get adequate sleep, manage stress, and have regular check-ups.' },
        { icon: '🏥', text: 'Find Doctor', userMessage: 'I need to find a doctor near me', botResponse: 'Please tell me what type of specialist you need and your location. For emergencies, call 108.' },
      ],
      hi: [
        { icon: '🤒', text: 'लक्षण जांच', userMessage: 'मेरे लक्षणों की जांच करनी है', botResponse: 'मैं आपके लक्षणों को समझने में मदद कर सकता हूं। कृपया बताएं कि आप क्या अनुभव कर रहे हैं।' },
        { icon: '💊', text: 'दवा जानकारी', userMessage: 'मुझे दवा के बारे में जानकारी चाहिए', botResponse: 'मैं दवाओं के बारे में सामान्य जानकारी प्रदान कर सकता हूं। कृपया दवा का नाम बताएं।' },
        { icon: '📋', text: 'स्वास्थ्य सुझाव', userMessage: 'सामान्य स्वास्थ्य सुझाव दें', botResponse: 'हाइड्रेटेड रहें, संतुलित आहार लें, नियमित व्यायाम करें, पर्याप्त नींद लें।' },
        { icon: '🏥', text: 'डॉक्टर खोजें', userMessage: 'मुझे डॉक्टर खोजना है', botResponse: 'कृपया बताएं कि आपको किस प्रकार के विशेषज्ञ की आवश्यकता है। आपात स्थिति के लिए 108 पर कॉल करें।' },
      ],
      ta: [
        { icon: '🤒', text: 'அறிகுறி சோதனை', userMessage: 'என் அறிகுறிகளை சரிபார்க்க வேண்டும்', botResponse: 'உங்கள் அறிகுறிகளை புரிந்துகொள்ள நான் உதவ முடியும். நீங்கள் என்ன அனுபவிக்கிறீர்கள் என்று விவரிக்கவும்।' },
        { icon: '💊', text: 'மருந்து தகவல்', userMessage: 'மருந்து பற்றிய தகவல் வேண்டும்', botResponse: 'மருந்துகள் பற்றிய பொதுவான தகவலை வழங்க முடியும். மருந்தின் பெயரைச் சொல்லுங்கள்।' },
        { icon: '📋', text: 'சுகாதார குறிப்புகள்', userMessage: 'பொதுவான சுகாதார குறிப்புகள் தாருங்கள்', botResponse: 'நீர்ச்சத்துடன் இருங்கள், சமச்சீர் உணவு, வழக்கமான உடற்பயிற்சி, போதுமான தூக்கம்.' },
        { icon: '🏥', text: 'மருத்துவரைக் கண்டறியவும்', userMessage: 'மருத்துவரைக் கண்டுபிடிக்க வேண்டும்', botResponse: 'உங்களுக்கு எந்த வகையான நிபுணர் தேவை என்று சொல்லுங்கள். அவசரநிலைக்கு 108 ஐ அழைக்கவும்।' },
      ],
    };
    return actions[currentLanguage] || actions['en'];
  };

  const handleQuickAction = (action: any) => {
    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: action.userMessage,
      sender: 'user',
      time: currentTime,
    };

    // Add bot response
    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      text: action.botResponse,
      sender: 'bot',
      time: currentTime,
    };

    setMessages(prev => [...prev, userMessage, botMessage]);
  };

  return (
    <div className="chatbot-page">
      {/* Header */}
      <header className="chatbot-header">
        <div className="header-content">
          <div className="header-left">
            <a href="/" className="back-button">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </a>
            <div className="bot-info">
              <div className="bot-avatar">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
              </div>
              <div className="bot-details">
                <h1>MediGuide AI</h1>
                <span className="bot-status">
                  <span className="status-dot"></span>
                  Online
                </span>
              </div>
            </div>
          </div>
          <div className="header-right">
            <select
              value={currentLanguage}
              onChange={(e) => changeLanguage(e.target.value)}
              className="language-selector"
            >
              {availableLanguages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.flag} {lang.nativeName}
                </option>
              ))}
            </select>
            {isAuthenticated && (
              <div className="user-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
                <span>{user?.name}</span>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Chat Area */}
      <main className="chat-container">
        <div className="chat-sidebar">
          <div className="sidebar-section">
            <h3>Quick Actions</h3>
            <div className="quick-actions">
              {getQuickActions().map((action: any, index: number) => (
                <button 
                  key={index} 
                  className="quick-action-btn"
                  onClick={() => handleQuickAction(action)}
                >
                  <span className="action-icon">{action.icon}</span>
                  <span className="action-text">{action.text}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="sidebar-section">
            <h3>Important Notice</h3>
            <div className="notice-card">
              <svg className="notice-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                <line x1="12" y1="9" x2="12" y2="13"></line>
                <line x1="12" y1="17" x2="12.01" y2="17"></line>
              </svg>
              <p>
                This AI provides general health information only. For emergencies, call{' '}
                <strong>108</strong> immediately.
              </p>
            </div>
          </div>

          <div className="sidebar-section">
            <h3>Features</h3>
            <ul className="features-list">
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                Multilingual Support
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                24/7 Availability
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                Secure & Private
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                Doctor-Ready Summary
              </li>
            </ul>
          </div>
        </div>

        <div className="chat-main">
          <div className="messages-container">
            {messages.map((message) => (
              <div key={message.id} className={`message ${message.sender}`}>
                {message.sender === 'bot' && (
                  <div className="message-avatar">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                  </div>
                )}
                <div className="message-content">
                  <div className="message-bubble">
                    <p style={{ whiteSpace: 'pre-line' }}>{message.text}</p>
                  </div>
                  <span className="message-time">{message.time}</span>
                </div>
                {message.sender === 'user' && (
                  <div className="message-avatar user-avatar">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="chat-input-container">
            <div className="input-wrapper">
              <button 
                type="button" 
                className={`voice-button ${isListening ? 'listening' : ''}`}
                onClick={handleVoiceInput}
                title="Voice input"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
                  <line x1="12" y1="19" x2="12" y2="23"></line>
                  <line x1="8" y1="23" x2="16" y2="23"></line>
                </svg>
              </button>
              <input
                type="text"
                placeholder={isListening ? 'Listening...' : 'Type your health question here...'}
                className="chat-input"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              />
              <button 
                type="button" 
                className="send-button" 
                onClick={handleSendMessage}
                disabled={!inputText.trim()}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
              </button>
            </div>
            <p className="input-hint">
              {isListening ? 'Speak now...' : 'Press Enter to send • Click mic for voice input'}
            </p>
          </div>
          <div ref={messagesEndRef} />
        </div>
      </main>
    </div>
  );
};

export default Chatbot;
