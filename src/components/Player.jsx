import { useState } from "react";

export default function Player({
  initialPlayerName,
  symbol,
  isPlayerActive,
  onChangeName,
}) {
  const [playerName, setPlayerName] = useState(initialPlayerName);
  const [isEditing, setIsEditing] = useState(false);

  function clickEditHandler() {
    setIsEditing((edting) => !edting);

    if (isEditing) {
      onChangeName(symbol, playerName);
    }
  }

  function playerNameOnChangeHandler(event) {
    setPlayerName(event.target.value);
  }

  let editablePlayerName = <span className="player-name">{playerName}</span>;

  if (isEditing) {
    editablePlayerName = (
      <input
        type="text"
        required
        value={playerName}
        onChange={playerNameOnChangeHandler}
      />
    );
  }

  return (
    <li className={isPlayerActive ? "active" : undefined}>
      <span className="player">
        {editablePlayerName}
        <span className="player-symbol">{symbol}</span>
      </span>
      <button onClick={clickEditHandler}>{isEditing ? "Save" : "Edit"}</button>
    </li>
  );
}
