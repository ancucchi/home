import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_PROJECTS,
  GAME_PROJECTS,
  WORK_PROJECTS,
  filterProjects,
} from './projects';

test('Il catalogo contiene esattamente 3 Web App Work e 2 Web App Game con gli URL richiesti', () => {
  assert.equal(WORK_PROJECTS.length, 3);
  assert.equal(GAME_PROJECTS.length, 2);
  assert.equal(ALL_PROJECTS.length, 5);

  assert.deepEqual(
    WORK_PROJECTS.map((p) => [p.title, p.url]),
    [
      ['S.Firmalo', 'https://sfirmalo.ancucchi.workers.dev/'],
      ['Fatturalo', 'https://fatturalo.ancucchi.workers.dev/'],
      ['Convertilo', 'https://convertilo.ancucchi.workers.dev/'],
    ],
  );

  assert.deepEqual(
    GAME_PROJECTS.map((p) => [p.title, p.url]),
    [
      ['Sfascialo', 'https://sfascialo.ancucchi.workers.dev/'],
      ['Sudoku', 'https://sudoku.ancucchi.workers.dev/'],
    ],
  );
});

test('filterProjects filtra correttamente per categoria', () => {
  assert.equal(filterProjects(ALL_PROJECTS, 'all').length, 5);

  const onlyWork = filterProjects(ALL_PROJECTS, 'work');
  assert.equal(onlyWork.length, 3);
  assert.ok(onlyWork.every((p) => p.category === 'work'));

  const onlyGame = filterProjects(ALL_PROJECTS, 'game');
  assert.equal(onlyGame.length, 2);
  assert.ok(onlyGame.every((p) => p.category === 'game'));
});
