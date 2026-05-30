// bez destrukturiranja
// function UserCard(props) {
//    return <p>{props.name} is {props.age} years old</p>
// }

function UserCard({name = "John Doe", age = 0}) {
    return <p>{name} is {age} years old</p>
}

export default UserCard;