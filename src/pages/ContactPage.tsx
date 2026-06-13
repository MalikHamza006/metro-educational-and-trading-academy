import { MapPin, Phone, Mail, Send, Clock, AlertCircle } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-20 px-6">

      {/* Header */}
      <div className="text-center space-y-4 mb-16">
        <div className="inline-block px-4 py-1.5 bg-red-50 text-red-600 rounded-full text-sm font-medium">
          Limited Seats Available
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Admissions Portal
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          Secure your placement desk and register your interest for specialized training programs.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">

        {/* Left Info Card - Improved */}
        <div className="bg-white rounded-2xl shadow-lg p-8 space-y-6 hover:shadow-xl transition-shadow">

          {/* Location */}
          <div className="flex gap-4">
            <div className="bg-red-50 rounded-xl p-2.5 h-fit">
              <MapPin className="text-red-600 w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-1">
                Institutional Campus
              </h2>
              <p className="text-gray-600">Islamabad, Pakistan</p>
              <button className="text-red-600 text-sm mt-2 hover:text-red-700 font-medium">
                Get Directions →
              </button>
            </div>
          </div>

          {/* Phone */}
          <div className="flex gap-4">
            <div className="bg-green-50 rounded-xl p-2.5 h-fit">
              <Phone className="text-green-600 w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">
                Registrations Call
              </h3>
              <p className="text-gray-600 space-y-1">
                <div>+92 337 4442000</div>
                <div>+92 337 4443000</div>
              </p>
              <div className="flex items-center gap-1 mt-2 text-xs text-gray-500">
                <Clock className="w-3 h-3" />
                <span>Mon-Sat, 9AM - 6PM</span>
              </div>
            </div>
          </div>

          {/* Email */}
          <div className="flex gap-4">
            <div className="bg-purple-50 rounded-xl p-2.5 h-fit">
              <Mail className="text-purple-600 w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">
                Academic Queries
              </h3>
              <p className="text-gray-600">metaacademy313@gmail.com</p>
              <p className="text-xs text-gray-500 mt-2">Response within 24 hours</p>
            </div>
          </div>

          {/* Notice - Improved */}
          <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
            <div className="flex gap-3">
              <AlertCircle className="text-amber-600 w-5 h-5 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-amber-800 leading-relaxed">
                Due to limited seating in live training environments, admissions are
                prioritized based on eligibility and registration timestamp.
              </p>
            </div>
          </div>

        </div>

        {/* Form Card - Improved */}
        <form className="bg-white rounded-2xl shadow-lg p-8 space-y-5">

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Full Name</label>
            <input
              className="w-full border border-gray-200 p-3 rounded-xl 
                         focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 
                         transition-all bg-gray-50/50 focus:bg-white"
              placeholder="Enter your full name"
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Contact Number</label>
            <input
              className="w-full border border-gray-200 p-3 rounded-xl 
                         focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 
                         transition-all bg-gray-50/50 focus:bg-white"
              placeholder="+92 XXX XXX XXX"
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Email Address</label>
            <input
              type="email"
              className="w-full border border-gray-200 p-3 rounded-xl 
                         focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 
                         transition-all bg-gray-50/50 focus:bg-white"
              placeholder="you@example.com"
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Select Course</label>
            <select className="w-full border border-gray-200 p-3 rounded-xl 
                             focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 
                             transition-all bg-gray-50/50 cursor-pointer">
              <option>Select Course Path</option>
              <option>Forex Trading Mastery</option>
              <option>Web Development</option>
              <option>UI/UX Design</option>
              <option>Freelancing Program</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Experience Level</label>
            <select className="w-full border border-gray-200 p-3 rounded-xl 
                             focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 
                             transition-all bg-gray-50/50 cursor-pointer">
              <option>Experience Rating</option>
              <option>Complete Beginner (0 Exp)</option>
              <option>Some Knowledge</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Additional Inquiries</label>
            <textarea
              className="w-full border border-gray-200 p-3 rounded-xl 
                         focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 
                         transition-all bg-gray-50/50 focus:bg-white resize-none"
              rows={4}
              placeholder="Tell us about your goals or any questions..."
            />
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white py-3.5 rounded-xl 
                       font-semibold transition-all duration-200 transform hover:scale-[1.02] 
                       active:scale-[0.98] shadow-md hover:shadow-lg flex items-center justify-center gap-2"
          >
            Submit Application
            <Send className="w-4 h-4" />
          </button>

          <p className="text-xs text-gray-400 text-center">
            By submitting, you agree to our terms and privacy policy
          </p>

        </form>

      </div>
    </div>
  );
}