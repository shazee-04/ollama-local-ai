async function test() {
    const response = await fetch('http://localhost:3000/api')
    const data = await response.text()

    alert(data)
}