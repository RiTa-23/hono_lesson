import { PageHeader } from "@/components/PageHeader";
import { Callout } from "@/components/Callout";
import { Quiz } from "@/components/Quiz";
import { ProgressCheck } from "@/components/ProgressCheck";
import { NextLink } from "@/components/NextLink";
import { CopyBlock } from "@/components/CopyBlock";

export function Verify() {
  return (
    <div>
      <PageHeader
        title="動作確認・よくあるトラブル"
        chapter="03"
        goal="手元のReact画面を本番のbackendにつないで実際に売り買いでき、本番特有のトラブルに対処できる"
        minutes={15}
      />

      <Callout variant="quest">
        <p>
          backendは公開できました。最後に、フロントエンド（React）の接続先を本番のbackend URLにつなぎ替えて、
          本番のD1で売り買いできる「本物のよろず屋」を完成させましょう。ここでは本番ならではのつまずきポイントもまとめて紹介します。
        </p>
      </Callout>

      <h2 className="mt-8 text-xl font-bold">1. フロントの接続先を本番backendに変える</h2>
      <p className="mt-3 leading-relaxed">
        フロントエンドは、<code className="rounded bg-muted px-1.5 py-0.5 text-xs">frontend/src/api.ts</code>
        の<code className="rounded bg-muted px-1.5 py-0.5 text-xs">API_BASE</code>
        に書かれたURLへリクエストを送っています。ここを、依頼No.02で表示された本番URLに書き換えます。
        末尾にスラッシュは付けません。
      </p>
      <CopyBlock
        lang="ts"
        title="frontend/src/api.ts（API_BASEだけ書き換え）"
        code={`// 変更前
// const API_BASE = "http://localhost:3000";

const API_BASE = "https://backend.あなたのサブドメイン.workers.dev";`}
      />
      <p className="mt-3 leading-relaxed">
        保存したら、第1回と同じようにフロントエンドを起動して
        <code className="rounded bg-muted px-1.5 py-0.5 text-xs">http://localhost:5173</code>
        を開きます。backendの<code className="rounded bg-muted px-1.5 py-0.5 text-xs">bun run dev</code>
        は起動しなくて構いません（つなぎ先はもうCloudflare上のbackendです）。
      </p>
      <CopyBlock
        lang="bash"
        title="ターミナル（frontendディレクトリで）"
        code={`bun run dev`}
      />
      <p className="mt-3 leading-relaxed">
        画面で何か購入したら、本番のD1に記録されたかを確かめてみましょう。
        所持金が減っていれば、本番のよろず屋で取引できています。
      </p>
      <CopyBlock
        lang="bash"
        title="ターミナル（backendディレクトリで）"
        code={`bun wrangler d1 execute yorozuya-db --remote --command "SELECT * FROM player"`}
      />
      <Callout variant="info" title="CORSの設定は変えなくてよいの？">
        <p>
          画面はまだ手元の<code className="rounded bg-muted px-1.5 py-0.5 text-xs">http://localhost:5173</code>
          で動いています。backendのCORSは第1回（第2回で<code className="rounded bg-muted px-1.5 py-0.5 text-xs">index.ts</code>
          を整理した後も同じ）で<code className="rounded bg-muted px-1.5 py-0.5 text-xs">origin: 'http://localhost:5173'</code>
          に絞ってあるので、本番のbackendでもこのオリジンからのアクセスは許可されます。
        </p>
      </Callout>

      <h2 className="mt-10 text-xl font-bold">2. フロントも公開するときのCORS設定</h2>
      <p className="mt-3 leading-relaxed">
        この講座ではフロントエンドは手元で動かしたままですが、フロントもCloudflare Pagesなどで公開すると、
        画面のオリジンが<code className="rounded bg-muted px-1.5 py-0.5 text-xs">https://〜.pages.dev</code>
        のような公開URLに変わります。そのときは、backendのCORSで
        <span className="font-medium">そのオリジンも許可する</span>必要があります。
        <code className="rounded bg-muted px-1.5 py-0.5 text-xs">origin</code>
        には配列で複数のオリジンを渡せるので、開発用と本番用を並べて書けます。
      </p>
      <CopyBlock
        lang="ts"
        title="backend/src/index.ts（フロントも公開する場合の例）"
        code={`app.use(
  '/api/*',
  cors({
    origin: ['http://localhost:5173', 'https://あなたのフロントのURL.pages.dev'],
  })
)`}
      />
      <p className="mt-3 leading-relaxed">
        backendのコードを変えたら、<code className="rounded bg-muted px-1.5 py-0.5 text-xs">bun run deploy</code>
        でもう一度デプロイするまで本番には反映されません。
      </p>

      <h2 className="mt-10 text-xl font-bold">3. よくあるトラブルと対処</h2>
      <ul className="mt-4 space-y-4 text-sm leading-relaxed">
        <li>
          <p className="font-medium">CORSエラーが出る</p>
          <p className="mt-1">
            → <code className="rounded bg-muted px-1.5 py-0.5 text-xs">origin</code>
            に指定したURLと、実際にアクセスしているフロントのURLが1文字でも違うと弾かれます
            （末尾のスラッシュの有無なども要注意）。ブラウザのDevToolsのエラーメッセージに
            表示される実際のオリジンをコピーして確認しましょう。
          </p>
        </li>
        <li>
          <p className="font-medium">compatibility_dateに関する警告・エラーが出る</p>
          <p className="mt-1">
            → <code className="rounded bg-muted px-1.5 py-0.5 text-xs">wrangler.jsonc</code>
            の<code className="rounded bg-muted px-1.5 py-0.5 text-xs">compatibility_date</code>
            が新しすぎる（未来の日付や、インストール済みのwranglerが対応しているより新しい日付）と、
            警告やデプロイ時のエラーになります。今日以前の日付にして、もう一度デプロイしましょう。
            逆に、日付が古いままでも動作に問題はありません（その日付時点の挙動で動き続けます）。
          </p>
        </li>
        <li>
          <p className="font-medium">「バインディングが見つからない」というエラーになる</p>
          <p className="mt-1">
            → <code className="rounded bg-muted px-1.5 py-0.5 text-xs">wrangler.jsonc</code>
            の<code className="rounded bg-muted px-1.5 py-0.5 text-xs">binding</code>
            名（例：<code className="rounded bg-muted px-1.5 py-0.5 text-xs">"DB"</code>）と、
            コードの<code className="rounded bg-muted px-1.5 py-0.5 text-xs">c.env.DB</code>
            の名前が一致しているか確認してください。
          </p>
        </li>
      </ul>

      <h2 className="mt-10 text-xl font-bold">4. 本番のログを見る</h2>
      <p className="mt-3 leading-relaxed">
        本番で何が起きているかは、<code className="rounded bg-muted px-1.5 py-0.5 text-xs">wrangler tail</code>
        でリアルタイムに確認できます。
      </p>
      <CopyBlock lang="bash" title="ターミナル" code={`bun wrangler tail`} />
      <p className="mt-3 leading-relaxed">
        backendディレクトリで実行したまま、ブラウザで購入・売却を試すと、リクエストのログが流れてくるのが見えます。
      </p>

      <h2 className="mt-10 text-xl font-bold">理解度チェック</h2>
      <Quiz
        question="本番のフロントからAPIを呼んだときにCORSエラーが出た。まず確認すべきことは？"
        choices={[
          "cors()のoriginに指定したURLと、実際にアクセスしているフロントのURLが完全に一致しているか",
          "backendのコードを全部書き直す",
          "D1データベースを作り直す",
        ]}
        answerIndex={0}
        explanation="CORSエラーの多くは、許可リストのオリジンと実際のオリジンが1文字違い（末尾のスラッシュなど）で起きます。まずはブラウザのエラーメッセージに表示される実際のオリジンを確認しましょう。"
      />

      <h2 className="mt-10 text-xl font-bold">よくあるつまずき</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 text-sm leading-relaxed">
        <li>
          本番につないだはずなのに、売り買いしても本番のD1が変わらない →
          <code className="rounded bg-muted px-1.5 py-0.5 text-xs">api.ts</code>
          の保存忘れや、<code className="rounded bg-muted px-1.5 py-0.5 text-xs">API_BASE</code>
          が<code className="rounded bg-muted px-1.5 py-0.5 text-xs">localhost:3000</code>
          のまま（ローカルのbackendが起動していて、そちらにつながっている）ことがよくあります。
          ブラウザのDevToolsのNetworkタブで、リクエスト先が
          <code className="rounded bg-muted px-1.5 py-0.5 text-xs">workers.dev</code>
          になっているか確認しましょう。
        </li>
        <li>
          backendのコード（CORSの設定など）を直したのに、本番の挙動が変わらない →
          本番に反映するには<code className="rounded bg-muted px-1.5 py-0.5 text-xs">bun run deploy</code>
          で再デプロイが必要です。<code className="rounded bg-muted px-1.5 py-0.5 text-xs">bun run dev</code>
          で動かしていたときのように、保存しただけでは反映されません。
        </li>
        <li>
          <code className="rounded bg-muted px-1.5 py-0.5 text-xs">bun wrangler tail</code>
          が<code className="rounded bg-muted px-1.5 py-0.5 text-xs">Required Worker name missing</code>
          で止まる → <code className="rounded bg-muted px-1.5 py-0.5 text-xs">backend</code>
          以外のディレクトリで実行しています。<code className="rounded bg-muted px-1.5 py-0.5 text-xs">backend</code>
          に移動して実行するか、<code className="rounded bg-muted px-1.5 py-0.5 text-xs">bun wrangler tail backend</code>
          のようにWorker名を指定してください。また、tailに出るのは起動した後に届いたリクエストだけなので、
          起動してから画面を操作しましょう。
        </li>
      </ul>

      <ProgressCheck id="s4-03-verify" label="画面を本番のbackendにつないで売り買いでき、本番のトラブルへの対処法を理解した" />
      <NextLink current="/session4/03-verify" />
    </div>
  );
}
