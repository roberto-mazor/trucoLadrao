import { TouchableOpacity, TouchableOpacityProps, Text, Alert } from "react-native"
import { styles} from './styles'


type Props = TouchableOpacityProps & {
    titulo: string,
    opacidade: number,
}

export default function Button({titulo, opacidade, ...rest} : Props){
return(
    <TouchableOpacity 
    {...rest}
    style={styles.button}
    >
        <Text style={styles.texto}>{titulo}</Text>
    </TouchableOpacity>
)
}