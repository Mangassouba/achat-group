import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectCurrentUser, updateUserProfile } from "../../features/auth/authSlice.js";
import { useUpdateProfileMutation, useChangePasswordMutation } from "../../features/auth/authApiSlice.js";

const inputClass =
  "w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500";
const labelClass = "block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1";
const cardClass = "bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6";

function Profile() {
  const dispatch = useDispatch();
  const user = useSelector(selectCurrentUser);

  const [updateProfile, { isLoading: savingProfile }] = useUpdateProfileMutation();
  const [changePassword, { isLoading: savingPassword }] = useChangePasswordMutation();

  const [profileForm, setProfileForm] = useState({
    fullName: user?.fullName || "",
    email: user?.email || "",
    phone: user?.phone || "",
  });
  const [profileError, setProfileError] = useState("");
  const [profileSuccess, setProfileSuccess] = useState(false);

  const [passwordForm, setPasswordForm] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState(false);

  async function handleProfileSubmit(e) {
    e.preventDefault();
    setProfileError("");
    setProfileSuccess(false);
    try {
      const { user: updated } = await updateProfile(profileForm).unwrap();
      dispatch(updateUserProfile(updated));
      setProfileSuccess(true);
    } catch (err) {
      setProfileError(err?.data?.message || "Erreur lors de la mise à jour.");
    }
  }

  async function handlePasswordSubmit(e) {
    e.preventDefault();
    setPasswordError("");
    setPasswordSuccess(false);

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError("Les deux mots de passe ne correspondent pas.");
      return;
    }

    try {
      await changePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      }).unwrap();
      setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
      setPasswordSuccess(true);
    } catch (err) {
      setPasswordError(err?.data?.message || "Erreur lors du changement de mot de passe.");
    }
  }

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Mon profil</h1>

      <div className={cardClass}>
        <h2 className="font-bold text-lg text-gray-900 dark:text-white mb-4">Informations personnelles</h2>
        <form onSubmit={handleProfileSubmit} className="space-y-4">
          <div>
            <label className={labelClass}>Nom complet</label>
            <input
              value={profileForm.fullName}
              onChange={(e) => setProfileForm({ ...profileForm, fullName: e.target.value })}
              required
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Email</label>
            <input
              type="email"
              value={profileForm.email}
              onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
              required
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Téléphone</label>
            <input
              value={profileForm.phone}
              onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Rôle</label>
            <input value={user?.role || ""} disabled className={`${inputClass} opacity-60 cursor-not-allowed`} />
          </div>

          {profileError && <p className="text-red-600 dark:text-red-400 text-sm">{profileError}</p>}
          {profileSuccess && <p className="text-emerald-600 dark:text-emerald-400 text-sm">Profil mis à jour.</p>}

          <button
            type="submit"
            disabled={savingProfile}
            className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-500 disabled:opacity-60"
          >
            Enregistrer
          </button>
        </form>
      </div>

      <div className={cardClass}>
        <h2 className="font-bold text-lg text-gray-900 dark:text-white mb-4">Changer le mot de passe</h2>
        <form onSubmit={handlePasswordSubmit} className="space-y-4">
          <div>
            <label className={labelClass}>Mot de passe actuel</label>
            <input
              type="password"
              value={passwordForm.currentPassword}
              onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
              required
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Nouveau mot de passe</label>
            <input
              type="password"
              minLength={6}
              value={passwordForm.newPassword}
              onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
              required
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Confirmer le nouveau mot de passe</label>
            <input
              type="password"
              minLength={6}
              value={passwordForm.confirmPassword}
              onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
              required
              className={inputClass}
            />
          </div>

          {passwordError && <p className="text-red-600 dark:text-red-400 text-sm">{passwordError}</p>}
          {passwordSuccess && <p className="text-emerald-600 dark:text-emerald-400 text-sm">Mot de passe mis à jour.</p>}

          <button
            type="submit"
            disabled={savingPassword}
            className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-500 disabled:opacity-60"
          >
            Changer le mot de passe
          </button>
        </form>
      </div>
    </div>
  );
}

export default Profile;
