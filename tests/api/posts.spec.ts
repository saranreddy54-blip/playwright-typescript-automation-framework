import type { PostPayload } from "../../src/utils/testData";
import { createSyntheticPost } from "../../src/utils/testData";
import { expect, test } from "../../src/fixtures/test";

type PostResponse = PostPayload & { id: number };

test.describe("Posts API", () => {
  test("returns an existing post", async ({ apiContext }) => {
    const response = await apiContext.get("/posts/1");

    expect(response.status()).toBe(200);
    await expect(response).toBeOK();

    const post = (await response.json()) as PostResponse;
    expect(post).toMatchObject({ id: 1, userId: 1 });
    expect(post.title).toEqual(expect.any(String));
    expect(post.body).toEqual(expect.any(String));
  });

  test("returns not found for a missing post", async ({ apiContext }) => {
    const response = await apiContext.get("/posts/999999");

    expect(response.status()).toBe(404);
  });

  test("accepts a synthetic post without persisting it", async ({
    apiContext,
  }) => {
    const payload = createSyntheticPost();
    const response = await apiContext.post("/posts", { data: payload });

    expect(response.status()).toBe(201);
    const createdPost = (await response.json()) as PostResponse;
    expect(createdPost).toMatchObject(payload);
    expect(createdPost.id).toEqual(expect.any(Number));
  });
});
