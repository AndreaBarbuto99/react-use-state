import MyButton from "./MyButton";
import languages from "../../languages";
import { useState } from "react";


export default function MyButtonList() {
    const [selectedId, setSelectedId] = useState(null);
    function renderButtons() {
        return languages.map((language) => {
            return (
                <MyButton
                    key={language.id}
                    title={language.title}
                    language={language}
                    isActive={selectedId === language.id}
                    description={language.description}
                    onClickToggle={() => setSelectedId(selectedId === language.id ? null : language.id)}
                />
            )
        })
    }

    return (
        <div>
            {renderButtons()}
        </div>
    )


}
