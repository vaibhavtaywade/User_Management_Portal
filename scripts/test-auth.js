// Simple simulation test for auth logic
const bcrypt = require("bcrypt")

async function testHashing() {
  const password = "password123"
  const hashed = await bcrypt.hash(password, 10)
  const match = await bcrypt.compare(password, hashed)
  console.log("[v0] Password Hashing Match:", match)
}

testHashing()
