import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Smile, Star, Rocket, CheckCircle2, Bell, Mail, User, Image } from 'lucide-react';

const icons = {
  Heart: Heart,
  Smile: Smile,
  Star: Star,
  Rocket: Rocket,
  CheckCircle2: CheckCircle2,
  Bell: Bell,
  Mail: Mail,
  User: User,
  Image: Image
};

const MessageCard = ({ sender, message, iconName, color, delay }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const IconComponent = icons[iconName] || Heart;

  return (
    <motion.div
      className="relative w-full h-64 perspective-1000"
      initial={{ opacity: 0, y: 50, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: delay, ease: "easeOut" }}
      whileHover={{ scale: 1.03 }}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="absolute w-full h-full rounded-3xl shadow-xl cursor-pointer preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front of the card */}
        <div
          className={`absolute w-full h-full bg-gradient-to-br ${color} rounded-3xl flex flex-col items-center justify-center p-6 backface-hidden`}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: delay + 0.3, type: "spring", stiffness: 200 }}
          >
            <IconComponent className="w-16 h-16 text-white mb-4" />
          </motion.div>
          <h3 className="text-2xl font-bold text-white text-center">
            Un mensaje de {sender}
          </h3>
          <p className="text-white/80 text-sm mt-2">
            Haz clic para leer
          </p>
        </div>

        {/* Back of the card */}
        <div
          className={`absolute w-full h-full bg-white rounded-3xl p-6 backface-hidden rotate-y-180 flex flex-col justify-between`}
        >
          <p className="text-gray-800 text-lg font-medium text-center flex-grow flex items-center justify-center">
            {message}
          </p>
          <p className="text-gray-500 text-sm text-right mt-4">
            — {sender}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default MessageCard;