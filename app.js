import React from 'react';
import { motion } from 'framer-motion';
import MessageCard from './components/MessageCard';
import MusicPlayer from './components/MusicPlayer';

const messagesData = [
  {
    sender: "Aldo",
    message: "Eres la persona más increíble que conozco. Te admiro mucho",
    iconName: "Heart",
    color: "from-red-400 to-pink-500"
  },
  {
    sender: " Vaquita",
    message: "Todos aqui te apoyamos y queremos como tal y como eres",
    iconName: "Star",
    color: "from-yellow-400 to-orange-500"
  },
  {
    sender: "Takeshi",
    message: "Nunca dejes que otras personas te hagan sentir mal, eres espceial",
    iconName: "Rocket",
    color: "from-blue-400 to-purple-500"
  },
  {
    sender: "Plantita",
    message: "Alexito eres una gran persona y mereces todo lo bueno de este mundo.",
    iconName: "Smile",
    color: "from-green-400 to-teal-500"
  },
  {
    sender: "Jean",
    message: "No sobrepienses demasiado, solo es un mal momento lo  estas haciendo bien",
    iconName: "CheckCircle2",
    color: "from-indigo-400 to-blue-500"
  },

];

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.h1
          className="text-5xl font-extrabold text-center text-gray-900 mb-12 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          ¡Un Mensaje Especial Para Ti!
        </motion.h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {messagesData.map((msg, index) => (
            <MessageCard
              key={index}
              sender={msg.sender}
              message={msg.message}
              iconName={msg.iconName}
              color={msg.color}
              delay={index * 0.1}
            />
          ))}
        </div>

        <motion.p
          className="text-center text-gray-600 mt-16 text-lg font-medium"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: messagesData.length * 0.1 + 0.5, ease: "easeOut" }}
        >
          ¡Esperamos que estos mensajes te alegren el día!
        </motion.p>
      </div>
      <MusicPlayer src="/music.mp3" />
    </div>
  );
}