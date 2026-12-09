import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BOOK_TOOLS, BOOKS, searchBooks } from './bookCatalog.ts';

function moodField(): { values: string[]; description: string } {
  const properties = BOOK_TOOLS[0].inputSchema.properties as { mood: { enum: string[]; description: string } };
  return { values: properties.mood.enum, description: properties.mood.description };
}

test('search_books offers only the moods the catalog uses, including cosy', () => {
  const { values, description } = moodField();
  const used = [...new Set(BOOKS.flatMap((book) => book.mood))];
  assert.deepEqual(values, used);
  assert.ok(values.includes('cosy'));
  assert.ok(description.includes('cosy'));
  assert.equal(values.includes('cozy'), false);
});

test('a catalog mood finds its book', () => {
  assert.deepEqual(searchBooks({ mood: 'cosy' }).map((book) => book.title), ['The Hobbit']);
});
