import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'file-search.opens-correct-file-with-shared-name'

export const test: Test = async ({ Editor, expect, FileSystem, Locator, QuickPick, Workspace }) => {
  const workspaceUri = await FileSystem.getTmpDir({ scheme: 'file' })
  const workspacePath = decodeURIComponent(new URL(workspaceUri).pathname).replace(/^\/([a-z]:)/i, '$1')
  await FileSystem.mkdir(`${workspaceUri}/client`)
  await FileSystem.mkdir(`${workspaceUri}/server`)
  await FileSystem.setFiles([
    { content: 'Client configuration', uri: `${workspaceUri}/client/config.txt` },
    { content: 'Server configuration', uri: `${workspaceUri}/server/config.txt` },
  ])
  // eslint-disable-next-line e2e/prefer-workspace-set-uri -- File-search results require the native workspace path with the pinned test renderer.
  await Workspace.setPath(workspacePath)
  await QuickPick.open()
  await QuickPick.setValue('config.txt')

  const labels = Locator('.QuickPickItemLabel', { hasText: 'config.txt' })
  const descriptions = Locator('.QuickPickItemDescription')
  const client = descriptions.nth(0)
  const server = descriptions.nth(1)
  await expect(labels).toHaveCount(2)
  await expect(client).toContainText('client')
  await expect(server).toContainText('server')
  await QuickPick.selectIndex(1)

  const picker = Locator('.QuickPick')
  await expect(picker).toBeHidden()
  await Editor.shouldHaveText('Server configuration')
}
