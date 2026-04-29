import { TextInput, TextInputProps,} from "react-native"
import { styles } from "./styles"

export default function Imput({...rest} : TextInputProps){
    return(
        <TextInput
            style={styles.input}
                {...rest}>
        </TextInput>
    )
}