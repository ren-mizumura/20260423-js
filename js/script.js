// JavaScriptの実行確認
console.log("Hello JavaScript!");

// 自由に変更して試す
const profile = {
    name : "name",
    address : "123abc@gmail.com",
    password : "123bc"
}

for (const value of Object.values(profile)) {
    console.log(value);
}