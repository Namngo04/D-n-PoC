import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Save, User, Phone, Calendar, Users } from 'lucide-react';

const AccountInfo = () => {
    const { user } = useAuth();
    const { showToast } = useToast();
    const [profile, setProfile] = useState({ phone: '', gender: 'Nam', dob: '1995-01-01' });

    useEffect(() => {
        const saved = localStorage.getItem(`profile_${user?.email}`);
        if (saved) {
            setProfile(JSON.parse(saved));
        }
    }, [user]);

    const handleSave = () => {
        localStorage.setItem(`profile_${user?.email}`, JSON.stringify(profile));
        showToast('Cập nhật hồ sơ thành công!', 'success');
    };

    return (
        <div className="animate-in fade-in duration-500">
            <h1 className="text-xl font-bold border-b pb-4 mb-8 uppercase tracking-tighter flex items-center gap-2">
                <User size={20} /> Thông tin tài khoản
            </h1>
            <div className="space-y-6 max-w-md">
                <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-gray-500 text-sm flex items-center gap-2">
                        <User size={16} /> Email
                    </span>
                    <span className="font-bold text-gray-800">{user?.email}</span>
                </div>
                <div className="space-y-2">
                    <label className="text-sm text-gray-600 font-medium flex items-center gap-2">
                        <Phone size={16} /> Số điện thoại
                    </label>
                    <input
                        type="tel"
                        value={profile.phone}
                        placeholder="Nhập số điện thoại"
                        className="w-full p-3 border rounded-lg outline-none focus:border-[#ee4d2d] transition"
                        onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm text-gray-600 font-medium flex items-center gap-2">
                        <Users size={16} /> Giới tính
                    </label>
                    <div className="flex gap-6">
                        {['Nam', 'Nữ', 'Khác'].map((g) => (
                            <label key={g} className="flex items-center gap-2 cursor-pointer text-sm font-bold">
                                <input
                                    type="radio"
                                    checked={profile.gender === g}
                                    onChange={() => setProfile({ ...profile, gender: g })}
                                    className="accent-[#ee4d2d]"
                                />{' '}
                                {g}
                            </label>
                        ))}
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-sm text-gray-600 font-medium flex items-center gap-2">
                        <Calendar size={16} /> Ngày sinh
                    </label>
                    <input
                        type="date"
                        value={profile.dob}
                        className="w-full p-3 border rounded-lg outline-none focus:border-[#ee4d2d]"
                        onChange={(e) => setProfile({ ...profile, dob: e.target.value })}
                    />
                </div>
                <button
                    onClick={handleSave}
                    className="bg-[#ee4d2d] text-white px-8 py-3 rounded-lg font-bold shadow-lg hover:bg-[#d73211] transition-all w-fit uppercase text-sm flex items-center gap-2"
                >
                    <Save size={16} /> Lưu thay đổi
                </button>
            </div>
        </div>
    );
};

export default AccountInfo;