import Int from "./Int";
import Capability from "./Capability";
import Featured from "./Featured";
import Process from "./Process";
import Book from "./Book";

const Vid = () => {
  return (
    <main className="mx-auto max-w-6xl px-6">
      <Int />
      <Capability />
      <Featured />
      <Process />
      <Book />
    </main>
  );
};

export default Vid;
