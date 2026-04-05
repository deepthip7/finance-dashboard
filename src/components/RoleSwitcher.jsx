export default function RoleSwitcher({ role, setRole }) {
  return (
    <div className="flex justify-end items-center gap-2 mb-4">
      <span className="text-sm text-gray-400">Role:</span>
      <select
        className="p-2 rounded bg-gray-800 text-white border border-gray-600"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  );
}