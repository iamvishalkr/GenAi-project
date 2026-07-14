import { useStore } from "../zustand/store";
import { ChatScreen } from "../components/ChatScreen";

const Dashboard = () => {
  const {
    currentPage,
    hiteshMsgs,
    piyushMsgs,
    addHiteshMsgs,
    addPiyushhMsgs,
    updateHiteshMsgs,
    updatePiyushhMsgs,
  } = useStore();
  const hiteshStarterMsg =
    "Hello ji, Aaj ka kya scene h? chai hamari ready h, aur aapki..";
  const piyushStarterMsg = "Alright welcome back! To batao aaj kya sikhna h...";
  if (currentPage === 1) {
    return (
      <ChatScreen
        Name="Hitesh Choudhary"
        username="hiteshchoudhary"
        messages={hiteshMsgs}
        addMessages={addHiteshMsgs}
        starterMsg={hiteshStarterMsg}
        updateMessages={updateHiteshMsgs}
        avatar={"https://avatars.githubusercontent.com/u/11613311?v=4"}
      />
    );
  }
  return (
    <ChatScreen
      Name="Piyush Garg"
      username="piyushgarg-dev"
      messages={piyushMsgs}
      addMessages={addPiyushhMsgs}
      starterMsg={piyushStarterMsg}
      updateMessages={updatePiyushhMsgs}
      avatar={"https://avatars.githubusercontent.com/u/44976328?v=4"}
    />
  );
};

export default Dashboard;
