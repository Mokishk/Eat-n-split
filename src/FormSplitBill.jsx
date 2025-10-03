import { useState } from "react";
import Button from "./Button";

function FormSplitBill({ selected, onSplitBill }) {
  const [bill, setBill] = useState("");
  const [baidByUser, setBaidByUser] = useState("");
  const baidByFriend = bill ? bill - baidByUser : "";
  const [whoIsPaying, setWhoIsPaying] = useState("user");
  function handleSubmit(e) {
    e.preventDefault();
    if (!bill || !baidByFriend) return;
    onSplitBill(whoIsPaying === "user" ? baidByFriend : -baidByFriend);
  }
  return (
    <form className="form-split-bill" onSubmit={handleSubmit}>
      <h2>Split a bill with {selected.name}</h2>
      <label>💰 Bill value</label>
      <input
        type="text"
        value={bill}
        onChange={(e) => setBill(Number(e.target.value))}
      />
      <label>🧍‍♀️ Your expense</label>
      <input
        type="text"
        value={baidByUser}
        onChange={(e) =>
          setBaidByUser(
            Number(e.target.value) > bill ? baidByUser : Number(e.target.value)
          )
        }
      />
      <label>👫 {selected.name}'s expense</label>
      <input type="text" disabled value={baidByFriend} />

      <label>🤑 Who is paying the bill</label>
      <select
        value={whoIsPaying}
        onChange={(e) => setWhoIsPaying(e.target.value)}
      >
        <option value="user">You</option>
        <option value="friend">{selected.name}</option>
      </select>
      <Button>Split bill</Button>
    </form>
  );
}

export default FormSplitBill;
