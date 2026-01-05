import styles from "./Button.module.css";
const Button=({buttonName, onClick})=>{
    return <>
    <button className={styles.button} onClick={onClick}>{buttonName}</button>
    </>
}
export default Button;