import Friend from "./Friend";

function List({ friends, onSelection, selected }) {
  return (
    <ul>
      {friends.map((friend) => (
        <Friend
          friend={friend}
          key={friend.id}
          onSelection={onSelection}
          selected={selected}
        />
      ))}
    </ul>
  );
}

export default List;
