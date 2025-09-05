import { UserPlusIcon, ArrowUpTrayIcon, BanknotesIcon } from '@heroicons/react/24/outline'
import { motion } from "framer-motion"

const SimpleSteps = () => {
  const steps = [
    {
      icon: <UserPlusIcon className="h-10 w-10 text-white" />,
      title: "Create An Account",
      description: "Sign up in minutes and gain access to secure investment opportunities."
    },
    {
      icon: <ArrowUpTrayIcon className="h-10 w-10 text-white" />,
      title: "Make Deposit",
      description: "Fund your account with flexible plans designed to suit your goals."
    },
    {
      icon: <BanknotesIcon className="h-10 w-10 text-white" />,
      title: "Withdraw Earnings",
      description: "Easily withdraw your profits once your investment duration is complete."
    }
  ]

  return (
    <section className="relative py-20 bg-gradient-to-br from-gray-800 via-gray-600 to-gray-400 text-white overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute w-96 h-96 bg-gray-500 rounded-full blur-3xl top-20 -left-20"></div>
        <div className="absolute w-96 h-96 bg-gray-700 rounded-full blur-3xl bottom-20 -right-20"></div>
      </div>

      <div className="mx-auto px-6 md:px-12 relative z-10">
        {/* Heading */}
        <div className="text-center mb-16">
          <motion.h2
            className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.7)]"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            3 Simple Steps with{" "}
            <motion.span
              className="text-[#E5C07B]"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              viewport={{ once: true }}
            >
              Fortivia Capital
            </motion.span>
          </motion.h2>

          <motion.p
            className="mt-4 text-gray-200 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            viewport={{ once: true }}
          >
            Get started on your journey to smart investments in just a few easy steps.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center transform transition duration-500 hover:-translate-y-3 hover:shadow-xl hover:shadow-black/40"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              {/* Icon Circle */}
              <div className="flex justify-center mb-6">
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-gray-700 to-gray-500 flex items-center justify-center shadow-lg animate-pulse-slow">
                  {step.icon}
                </div>
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold mb-3 text-white">{step.title}</h3>

              {/* Description */}
              <p className="text-gray-200 leading-relaxed mb-6">
                {step.description}
              </p>

              {/* Step number */}
              <div className="mx-auto w-10 h-10 bg-[#E5C07B] text-black font-bold rounded-full flex items-center justify-center">
                {index + 1}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes pulse-slow {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.08); opacity: 0.85; }
          }
          .animate-pulse-slow {
            animation: pulse-slow 4s ease-in-out infinite;
          }
        `}
      </style>
    </section>
  )
}

export default SimpleSteps
