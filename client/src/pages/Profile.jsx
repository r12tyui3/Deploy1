import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { userService } from '../services/userService'
import toast from 'react-hot-toast'
import { HiOutlineUser, HiOutlineMail, HiOutlineLockClosed, HiOutlinePencil, HiOutlineCheck, HiOutlineX, HiOutlineEye, HiOutlineEyeOff, HiOutlineShieldCheck } from 'react-icons/hi'
import LoadingSpinner from '../components/LoadingSpinner'

const Profile = () => {
    const { user, updateUser } = useAuth()
    const [isEditing, setIsEditing] = useState(false)
    const [isChangingPassword, setIsChangingPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const [showPasswords, setShowPasswords] = useState({ current: false, new: false, confirm: false })
    const [profileData, setProfileData] = useState({ fullName: user?.fullName || '', email: user?.email || '' })
    const [passwordData, setPasswordData] = useState({ currentPassword: '', newPassword: '', confirmNewPassword: '' })
    const [errors, setErrors] = useState({})

    const formatDate = (dateString) => dateString ? new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'Never'

    const handleProfileUpdate = async (e) => {
        e.preventDefault()
        if (!profileData.fullName.trim() || !profileData.email.trim()) {
            setErrors({ fullName: !profileData.fullName.trim() ? 'Required' : '', email: !profileData.email.trim() ? 'Required' : '' })
            return
        }
        setLoading(true)
        try {
            const response = await userService.updateProfile(profileData)
            updateUser(response.data.data.user)
            toast.success('Profile updated!')
            setIsEditing(false)
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to update')
        } finally { setLoading(false) }
    }

    const handlePasswordChange = async (e) => {
        e.preventDefault()
        if (!passwordData.currentPassword || !passwordData.newPassword || passwordData.newPassword !== passwordData.confirmNewPassword) {
            setErrors({ confirmNewPassword: 'Passwords must match' })
            return
        }
        setLoading(true)
        try {
            await userService.changePassword(passwordData)
            toast.success('Password changed!')
            setIsChangingPassword(false)
            setPasswordData({ currentPassword: '', newPassword: '', confirmNewPassword: '' })
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to change password')
        } finally { setLoading(false) }
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="mb-8"><h1 className="text-3xl font-bold text-white mb-2">Profile Settings</h1></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="glass-card p-6 text-center">
                    <div className="avatar avatar-lg mx-auto mb-4 bg-gradient-to-br from-primary-500 to-secondary-500">{user?.fullName?.charAt(0).toUpperCase()}</div>
                    <h2 className="text-xl font-bold text-white mb-1">{user?.fullName}</h2>
                    <p className="text-dark-400 mb-4">{user?.email}</p>
                    <span className={`badge ${user?.role === 'admin' ? 'badge-admin' : 'badge-user'}`}><HiOutlineShieldCheck className="w-4 h-4 mr-1" />{user?.role}</span>
                </div>
                <div className="lg:col-span-2 space-y-6">
                    <div className="glass-card p-6">
                        <div className="flex justify-between mb-4"><h3 className="text-lg font-semibold text-white">Profile</h3>{!isEditing && <button onClick={() => setIsEditing(true)} className="text-primary-400"><HiOutlinePencil className="w-4 h-4" /></button>}</div>
                        {isEditing ? (
                            <form onSubmit={handleProfileUpdate} className="space-y-4">
                                <input type="text" value={profileData.fullName} onChange={(e) => setProfileData(p => ({ ...p, fullName: e.target.value }))} className="input-field" placeholder="Full Name" />
                                <input type="email" value={profileData.email} onChange={(e) => setProfileData(p => ({ ...p, email: e.target.value }))} className="input-field" placeholder="Email" />
                                <div className="flex gap-2"><button type="submit" disabled={loading} className="btn-primary">{loading ? <LoadingSpinner size="sm" /> : 'Save'}</button><button type="button" onClick={() => setIsEditing(false)} className="btn-secondary">Cancel</button></div>
                            </form>
                        ) : (
                            <div className="space-y-3">
                                <div className="p-3 bg-dark-800/30 rounded-xl"><p className="text-xs text-dark-400">Name</p><p className="text-white">{user?.fullName}</p></div>
                                <div className="p-3 bg-dark-800/30 rounded-xl"><p className="text-xs text-dark-400">Email</p><p className="text-white">{user?.email}</p></div>
                            </div>
                        )}
                    </div>
                    <div className="glass-card p-6">
                        <div className="flex justify-between mb-4"><h3 className="text-lg font-semibold text-white">Password</h3>{!isChangingPassword && <button onClick={() => setIsChangingPassword(true)} className="btn-secondary text-sm">Change</button>}</div>
                        {isChangingPassword && (
                            <form onSubmit={handlePasswordChange} className="space-y-4">
                                <input type="password" value={passwordData.currentPassword} onChange={(e) => setPasswordData(p => ({ ...p, currentPassword: e.target.value }))} className="input-field" placeholder="Current Password" />
                                <input type="password" value={passwordData.newPassword} onChange={(e) => setPasswordData(p => ({ ...p, newPassword: e.target.value }))} className="input-field" placeholder="New Password" />
                                <input type="password" value={passwordData.confirmNewPassword} onChange={(e) => setPasswordData(p => ({ ...p, confirmNewPassword: e.target.value }))} className="input-field" placeholder="Confirm Password" />
                                <div className="flex gap-2"><button type="submit" disabled={loading} className="btn-primary">{loading ? <LoadingSpinner size="sm" /> : 'Update'}</button><button type="button" onClick={() => setIsChangingPassword(false)} className="btn-secondary">Cancel</button></div>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Profile
