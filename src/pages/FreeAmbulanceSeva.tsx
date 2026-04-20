import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Clock3, Phone, Heart } from 'lucide-react';

const storyParagraphs = [
  'Late at night, when everything is quiet, emergencies feel even more frightening.',
  'At Aarna Foundation, we receive calls during these hours, voices filled with panic. A loved one needs urgent help. They ask for an ambulance. But instead of immediate support, they are asked to pay a huge amount.',
  'In those moments, families are not just fighting for someones life-they are struggling to arrange money. They request time. They make calls. And with every passing minute, the situation becomes more critical.',
  'One such night stayed with us.',
  'A family called in tears. They needed an ambulance urgently, but they could not afford it. They kept saying, "Please wait...we are arranging money." and all we could think was what if help first, without this delay',
  'That question led to this mission.',
  'We realized that for many people, ambulances are simply not affordable when they are needed the most.',
  'And in an emergency, no one should have to think about money.',
  'Our Mission: Aarna Foundation is starting a Free Ambulance Service so that help reaches people on time, without stress, without delay and without financial burden.',
  'Why Your Support Matters',
  'Running an ambulance service requires constant readiness which includes fuel, maintenance, and a dedicated team available 24/7. Your contribution helps keep this service alive for those who need it the most.',
  'Even a small donation can help save a life.',
  'What your Support Makes Possible',
  'Fast response saves lives',
  'Every minute matters in an emergency.This seva removes delays caused by last-minute fundraising.',
  'Relief for families',
  'In critical moments, families deserve immediate help, not negotiations about cost.',
  'Dignity in crisis',

  'This is more than transportation. It is about ensuring every call for help is met with care and action.',
  'Join Us',
  'Lets make sure no call for help goes unanswered.',
];

const supportPoints = [
  {
    icon: <Clock3 className="h-6 w-6 text-red-600" />,
    title: 'Fast response matters',
    description:
      'In emergencies, every minute matters. This seva is meant to remove delays caused by urgent fundraising in the middle of a crisis.',
  },
  {
    icon: <Phone className="h-6 w-6 text-red-600" />,
    title: 'Families need relief, not negotiation',
    description:
      'When loved ones are in danger, families should be able to call for help and receive support immediately, not be trapped in a conversation about cost.',
  },
  {
    icon: <Heart className="h-6 w-6 text-red-600" />,
    title: 'Your donation keeps the service ready',
    description:
      'Fuel, maintenance, and round-the-clock readiness all depend on community support. Each contribution helps keep an ambulance available when the next call comes in.',
  },
];

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const FreeAmbulanceSeva: React.FC = () => {
  return (
    <>
      <div className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: 'url("Ngo Images/Jeevandaan2.webp")' }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-red-900/90 via-red-700/80 to-neutral-900/80"></div>
        </div>

        <div className="container-custom relative z-10">
          <div className="max-w-3xl">


            <motion.h1
              className="text-white mb-6"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              Free Ambulance Seva
            </motion.h1>

            <motion.p
              className="text-xl text-white/90 max-w-2xl mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              No family should lose precious time in an emergency because an ambulance is too expensive.
              This initiative is being built so help can reach people quickly, calmly, and without financial burden.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              <Link
                to="/donate"
                className="btn bg-red-600 text-white hover:bg-red-700 text-base px-8 py-3"
              >
                Support This Service
              </Link>
              <Link
                to="/programs"
                className="btn bg-white text-red-700 hover:bg-red-50 text-base px-8 py-3"
              >
                Back to Programs
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      <section className="section bg-white">
        <div className="container-custom">
          <motion.div
            className="max-w-4xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <div className="rounded-3xl border border-red-100 bg-gradient-to-br from-red-50 to-white p-8 md:p-12 shadow-sm">
              <div className="flex items-center mb-6">

                <div>
                  <h2 className="mb-1 text-neutral-900">Why We Are Starting It</h2>
                  <p className="text-neutral-600">
                    A story from the calls we receive when urgency and affordability collide.
                  </p>
                </div>
              </div>

              <div className="space-y-5 text-lg leading-8 text-neutral-700">
                {storyParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section bg-neutral-50">
        <div className="container-custom">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="mb-4">What Your Support Makes Possible</h2>
            <p className="text-neutral-600 text-lg">
              This seva is about more than transport. It is about dignity, speed, and making sure
              a cry for help is met with action instead of delay.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {supportPoints.map((point) => (
              <motion.div
                key={point.title}
                className="rounded-2xl bg-white p-8 shadow-sm border border-neutral-200"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                variants={fadeIn}
              >
                <div className="mb-4 inline-flex rounded-2xl bg-red-50 p-3">{point.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{point.title}</h3>
                <p className="text-neutral-600">{point.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-red-600 text-white">
        <div className="container-custom text-center">
          <motion.h2
            className="mb-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            Help Keep An Ambulance Ready
          </motion.h2>

          <motion.p
            className="text-white/90 text-xl max-w-3xl mx-auto mb-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            Fuel, maintenance, and a prepared response team all require steady support.
            Your donation can help us reach people in their most urgent hour.
          </motion.p>

          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <Link
              to="/donate"
              className="btn bg-white text-red-700 hover:bg-red-50 px-8 py-3"
            >
              Donate Now
            </Link>
            <Link
              to="/join-us"
              className="btn bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-3"
            >
              Volunteer With Us
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default FreeAmbulanceSeva;
