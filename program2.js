const fs = require('fs')

fs.writeFile('std.txt', 'Name: Utkarsh', (err) => {
    if (err){
    console.log(err);
}
else{
    console.log("File written ");
}
}
)

fs.appendFile('std.txt', ' \nAge: 20', (err) => {
    if (err){
    console.log(err);
}
else{
    console.log("File appended "+ this.data);
}
})