import ErrorNumber from "./ErrorNumber";
import { error404 } from "../../data/error";
import ErrorText from "./ErrorText";
import ErrorBtns from "./ErrorBtns";

function NotFound() {
  return (
    <div className="not-found flex flex-col justify-center items-center text-center min-h-[70vh]">
      <ErrorNumber />
      <ErrorText data={error404} />
      <ErrorBtns
        data={{
          errorBtnHome: error404.errorBtnHome,
        }}
      />
    </div>
  );
}

export default NotFound;
