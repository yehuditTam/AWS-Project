import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, QueryCommand } from "@aws-sdk/lib-dynamodb";

const client = DynamoDBDocumentClient.from(new DynamoDBClient());

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Content-Type": "application/json",
};

export const handler = async (event) => {
  const { CategoryCode } = event.queryStringParameters ?? {};

  if (!CategoryCode) {
    return {
      statusCode: 400,
      headers: CORS_HEADERS,
      body: JSON.stringify({ error: "Missing required parameter: CategoryCode" }),
    };
  }

  const { Items } = await client.send(
    new QueryCommand({
      TableName: "Products",
      KeyConditionExpression: "CategoryCode = :cat",
      ExpressionAttributeValues: { ":cat": CategoryCode },
    })
  );

  return {
    statusCode: 200,
    headers: CORS_HEADERS,
    body: JSON.stringify(Items ?? []),
  };
};
