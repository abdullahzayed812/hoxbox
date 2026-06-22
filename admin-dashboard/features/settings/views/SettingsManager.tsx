/**
 * HOXBOX - Admin Dashboard Settings
 */

import React, { useState } from 'react';
import { Card, FormInput, FormSelect, FormTextarea, Button, Toggle } from '../../components/AdminComponents';

export const SettingsManager: React.FC = () => {
  const [settings, setSettings] = useState({
    appName: 'HOXBOX',
    supportEmail: 'support@hoxbox.com',
    maintenanceMode: false,
    registrationEnabled: true,
    maxDevices: 3,
    defaultWorld: 'classic',
    minPasswordLength: 8,
    sessionTimeout: 24,
    maxCoinsPerDay: 500,
    watchCoinsPerMinute: 2,
    referralCoins: 50,
    dailyBonus: 50,
  });

  const handleSave = () => {
    alert('Settings saved successfully!');
  };

  return (
    <div style={{ padding: '24px', maxWidth: '800px' }}>
      <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0, marginBottom: '8px' }}>Settings</h1>
      <p style={{ color: '#94a3b8', margin: 0, marginBottom: '24px' }}>Configure platform settings and preferences</p>

      {/* General Settings */}
      <Card title="General Settings">
        <FormInput label="App Name" value={settings.appName} onChange={(v) => setSettings({ ...settings, appName: v })} />
        <FormInput label="Support Email" type="email" value={settings.supportEmail} onChange={(v) => setSettings({ ...settings, supportEmail: v })} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '16px' }}>
          <Toggle checked={settings.maintenanceMode} onChange={(v) => setSettings({ ...settings, maintenanceMode: v })} label="Maintenance Mode" />
          <Toggle checked={settings.registrationEnabled} onChange={(v) => setSettings({ ...settings, registrationEnabled: v })} label="User Registration" />
        </div>
      </Card>

      {/* Security Settings */}
      <Card title="Security Settings" style={{ marginTop: '24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <FormInput label="Minimum Password Length" type="number" value={String(settings.minPasswordLength)} onChange={(v) => setSettings({ ...settings, minPasswordLength: parseInt(v) || 8 })} />
          <FormInput label="Session Timeout (hours)" type="number" value={String(settings.sessionTimeout)} onChange={(v) => setSettings({ ...settings, sessionTimeout: parseInt(v) || 24 })} />
          <FormInput label="Max Devices Per Account" type="number" value={String(settings.maxDevices)} onChange={(v) => setSettings({ ...settings, maxDevices: parseInt(v) || 3 })} />
          <FormSelect label="Default World" value={settings.defaultWorld} onChange={(v) => setSettings({ ...settings, defaultWorld: v })} options={[
            { value: 'classic', label: 'Classic' },
            { value: 'boy', label: 'Boy Universe' },
            { value: 'girl', label: 'Girl Universe' },
            { value: 'femboy', label: 'Femboy Universe' },
          ]} />
        </div>
      </Card>

      {/* Coins Settings */}
      <Card title="Coins & Rewards" style={{ marginTop: '24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <FormInput label="Daily Bonus" type="number" value={String(settings.dailyBonus)} onChange={(v) => setSettings({ ...settings, dailyBonus: parseInt(v) || 50 })} />
          <FormInput label="Coins Per Minute Watched" type="number" value={String(settings.watchCoinsPerMinute)} onChange={(v) => setSettings({ ...settings, watchCoinsPerMinute: parseInt(v) || 2 })} />
          <FormInput label="Max Coins Per Day" type="number" value={String(settings.maxCoinsPerDay)} onChange={(v) => setSettings({ ...settings, maxCoinsPerDay: parseInt(v) || 500 })} />
          <FormInput label="Referral Bonus" type="number" value={String(settings.referralCoins)} onChange={(v) => setSettings({ ...settings, referralCoins: parseInt(v) || 50 })} />
        </div>
      </Card>

      {/* Save Button */}
      <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'flex-end' }}>
        <Button onClick={handleSave}>💾 Save Settings</Button>
      </div>
    </div>
  );
};

export default SettingsManager;