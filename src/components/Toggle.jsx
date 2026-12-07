import Switch from "react-switch";

export default function Toggle({ checked, onChange }) {
  return (
    <label className="toggle-box">
      <span>Confetti</span>
      <Switch
        onChange={onChange}
        checked={checked}
        onColor="#86d3ff"
        onHandleColor="#2693e6"
        offColor="#ccc"
        handleDiameter={28}
        height={20}
        width={52}
        borderRadius={20}
        uncheckedIcon={false}
        checkedIcon={false}
      />
    </label>
  );
}
