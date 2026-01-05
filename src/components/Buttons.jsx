import styles from "./Buttons.module.css";
import Button from "./Button.jsx";
const Buttons=({onButtonClick})=>{
    const buttonName = ["C", "1", "2", "+", "3", "4", "-", "5", "6", "*", "7", "8", "/", "=", "9", "0", "."];
    return <div className={styles.buttonsContainer}>
        {buttonName.map((btn, index)=><Button key={index} buttonName={btn} onClick={()=>onButtonClick(btn)}></Button>)}
      </div>
}
export default Buttons;