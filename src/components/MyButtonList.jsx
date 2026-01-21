import MyButton from "./MyButton";
import languages from "../../languages";


export default function MyButtonList() {
    function renderButtons() {
        return languages.map((language) => {
            return (
                <MyButton key={language.id} language={language} />
            )
        })
    }

    return (
        <div>
            {renderButtons()}
        </div>
    )


}
