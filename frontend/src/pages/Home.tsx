import { useStore } from "../zustand/store";
import { ChatScreen } from "../components/ChatScreen";

const Home = () => {
  const {
    currentPage,
    hiteshMsgs,
    piyushMsgs,
    addHiteshMsgs,
    addPiyushhMsgs,
    updateHiteshMsgs,
    updatePiyushhMsgs,
    deleteHiteshMsgs,
    deletePiyushhMsgs,
  } = useStore();
  const hiteshStarterMsg =
    "Hello ji, Aaj ka kya scene h? chai hamari ready h, aur aapki..";
  const piyushStarterMsg = "Alright welcome back! To batao aaj kya sikhna h...";
  if (currentPage === 0) {
    return (
      <ChatScreen
        Name="Hitesh Choudhary"
        username="hiteshchoudhary"
        messages={hiteshMsgs}
        addMessages={addHiteshMsgs}
        starterMsg={hiteshStarterMsg}
        updateMessages={updateHiteshMsgs}
        deleteMessages={deleteHiteshMsgs}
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
      deleteMessages={deletePiyushhMsgs}
    />
  );
};

export default Home;
