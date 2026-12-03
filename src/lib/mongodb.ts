import { MongoClient } from "mongodb";

// 서버리스(Vercel)·개발 서버의 핫리로드에서도 연결을 하나만 재사용하도록 전역에 캐시합니다.
const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

function getClientPromise(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다. (.env.local 확인)");
  }
  if (!globalForMongo._mongoClientPromise) {
    globalForMongo._mongoClientPromise = new MongoClient(uri).connect().catch((err) => {
      // 연결에 실패하면 캐시를 비워 다음 요청에서 다시 시도합니다.
      globalForMongo._mongoClientPromise = undefined;
      throw err;
    });
  }
  return globalForMongo._mongoClientPromise;
}

type ClickDoc = { _id: string; count: number };

// DB 이름은 MONGODB_URI 경로(/linknamu)에서 가져옵니다.
export async function getClicksCollection() {
  const client = await getClientPromise();
  return client.db().collection<ClickDoc>("clicks");
}
