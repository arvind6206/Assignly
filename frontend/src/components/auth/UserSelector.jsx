import { UserRound, ChevronDown } from "lucide-react";

const UserSelector = ({ users, selectedUser, onUserChange }) => {
    return (
        <div>
            <label
                htmlFor="account"
                className="block text-sm font-semibold text-slate-700 mb-3"
            >
                Select your account
            </label>

            <div className="relative">
                <UserRound
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />

                <select
                    id="account"
                    value={selectedUser}
                    onChange={(e) => onUserChange(e.target.value)}
                    required
                    className="w-full appearance-none rounded-xl
                        border border-slate-200 bg-white
                        py-3.5 pl-12 pr-10 text-sm text-slate-700
                        outline-none transition-all
                        focus:border-indigo-500 focus:ring-4
                        focus:ring-indigo-100"
                >
                    <option value="" disabled>
                        Choose your account
                    </option>

                    {users.map((user) => (
                        <option key={user.id} value={user.id}>
                            {user.name}
                        </option>
                    ))}
                </select>

                <ChevronDown
                    size={18}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />
            </div>
        </div>
    );
};

export default UserSelector;