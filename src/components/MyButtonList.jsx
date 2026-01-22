import MyButton from "./MyButton";
import languages from "../../languages";
import { useState } from "react";

export default function MyButtonList() {
    const [selectedP, setSelectedP] = useState(null)

    return (
        <>
            <div>
                {languages.map((language) => (
                    <MyButton
                        key={language.id}
                        title={language.title}
                        description={language.description}
                        setSelectedP={setSelectedP}
                    />
                ))}
            </div>
            <p>
                {selectedP}
            </p>
        </>
    );
}
