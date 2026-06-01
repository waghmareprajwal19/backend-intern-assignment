import app from "./app";
import { env } from "./config/env";
import { prisma } from "./config/database";

async function main() {
  await prisma.$connect();
  app.listen(env.PORT, () => {
    console.log(`Server running on http://localhost:${env.PORT}`);
    console.log(`Swagger docs: http://localhost:${env.PORT}/api/docs`);
  });
}

main().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
