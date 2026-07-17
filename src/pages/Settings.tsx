import { useState } from 'react'

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`relative w-11 h-6 rounded-full transition-colors ${
        checked ? 'bg-indigo-600' : 'bg-slate-300'
      }`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
          checked ? 'translate-x-5' : ''
        }`}
      />
    </button>
  )
}

export default function Settings() {
  const [name, setName] = useState('John Doe')
  const [email, setEmail] = useState('john@example.com')
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    push: true,
  })

  return (
    <div className="p-6 max-w-2xl space-y-8">
      {/* profile */}
      <section>
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Profile</h2>
        <div className="bg-white rounded-xl border p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          <button className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors">
            Save Changes
          </button>
        </div>
      </section>

      {/* notifications */}
      <section>
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Notifications</h2>
        <div className="bg-white rounded-xl border divide-y">
          {[
            { label: 'Email notifications', key: 'email' as const, desc: 'Receive order updates via email' },
            { label: 'SMS alerts', key: 'sms' as const, desc: 'Get SMS for urgent issues' },
            { label: 'Push notifications', key: 'push' as const, desc: 'Browser push notifications' },
          ].map(({ label, key, desc }) => (
            <div key={key} className="flex items-center justify-between px-5 py-4">
              <div>
                <p className="text-sm font-medium text-slate-800">{label}</p>
                <p className="text-xs text-slate-500">{desc}</p>
              </div>
              <Toggle
                checked={notifications[key]}
                onChange={(v) => setNotifications({ ...notifications, [key]: v })}
              />
            </div>
          ))}
        </div>
      </section>

      {/* theme */}
      <section>
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Theme</h2>
        <div className="bg-white rounded-xl border p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-800">Appearance</p>
              <p className="text-xs text-slate-500">Switch between light and dark mode</p>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-1.5 bg-indigo-600 text-white text-sm font-medium rounded-lg">
                Light
              </button>
              <button className="px-4 py-1.5 bg-slate-100 text-slate-600 text-sm font-medium rounded-lg hover:bg-slate-200">
                Dark
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
