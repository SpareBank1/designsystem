import{j as e,M as o,C as i,a}from"./index-BP3eNcNz.js";import{useMDXComponents as s}from"./index-DmqVK_gK.js";import{F as d,S as l,I as m}from"./FileUpload.stories-1wdxl3EZ.js";import{I as p}from"./InstallImport-C_2Qeytj.js";import"./iframe-D2Vz_6IM.js";import"./index-DQDNmYQF.js";import"./index-DMkFJtLM.js";import"./index-CFFhkS_s.js";import"./index-DgH-xKnr.js";import"./index-DrFu-skq.js";import"./Icon-C3s1OswO.js";import"./index-D2FocPV0.js";import"./SecondaryButton-DBDUST9e.js";import"./BaseButton-DQM5pAH9.js";import"./fixedForwardRef-DqyCgkTx.js";import"./InputGroup-BOYEkbY1.js";import"./Collapse-D2HS3Sy-.js";import"./Input-COhs6psf.js";import"./Checkbox-CaN_cHaR.js";import"./Heading-D3oFbALb.js";import"./Paragraph-j_y_RLec.js";const c=["@sb1/ffe-buttons-react","@sb1/ffe-file-upload","@sb1/ffe-form","@sb1/ffe-icons-react","@sb1/ffe-buttons","@sb1/ffe-core","@sb1/ffe-icons"];function r(t){const n={code:"code",h1:"h1",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",...s(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
`,e.jsx(n.h1,{id:"fileupload",children:"FileUpload"}),`
`,e.jsx(n.p,{children:"En komponent for å laste opp filer, for eksempel Excel-ark eller annen dokumentasjon."}),`
`,e.jsx(p,{packageName:"@sb1/ffe-file-upload-react",dependencies:c}),`
`,e.jsx(n.h2,{id:"hvordan-bruke-komponenten",children:"Hvordan bruke komponenten"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsx(n.li,{children:"Brukeren velger filer i native filopplastingsview eller via 'drag and drop'"}),`
`,e.jsx(n.li,{children:"Browseren mottar event-callback, med info om filene, om at brukeren har valg filer for opplasting, men disse er enda ikke lastet opp"}),`
`,e.jsxs(n.li,{children:["Du må selv starte nedlasting av valgte filer fra klientens filsystem (ved å bruke ",e.jsx(n.code,{children:"getFileContent.ts"}),")"]}),`
`,e.jsxs(n.li,{children:["Oppretter et objekt med info om filene og send disse inn til ",e.jsx(n.code,{children:"FileUpload"})," som ",e.jsx(n.code,{children:"files"}),"."]}),`
`,e.jsx(n.li,{children:"Du må selv å avvise filer med feil størrelse eller type."}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"files"})," objektet er indeksert på navn med selve ",e.jsx(n.code,{children:"name"})," påkrevet, mens ",e.jsx(n.code,{children:"error"})," og ",e.jsx(n.code,{children:"document"})," er optional."]}),`
`,e.jsxs(n.li,{children:["Et eksempel på ",e.jsx(n.code,{children:"files"})," som inkluderer de 3 mulighetene:"]}),`
`]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-ts",children:`const files = {
    fileBeingUploaded: {
        name: 'fileBeingUploaded',
    },
    fileWithError: {
        name: 'fileWithError',
        error: 'Feil filtype',
    },
    fileUploaded: {
        name: 'fileUploaded',
        document: {
            content: '(data)',
        },
    },
};
`})}),`
`,e.jsx(i,{of:l}),`
`,e.jsx(a,{of:l}),`
`,e.jsx(n.h2,{id:"tekst-i-opplastingsfeltet",children:"Tekst i opplastingsfeltet"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"uploadTitle"})," vises på alle skjermstørrelser. Skriv en instruks som gir mening også på mobil, der man ikke kan dra filer, for eksempel «Last opp ny arbeidskontrakt eller lønnsbrev her.». ",e.jsx(n.code,{children:"uploadMicroText"})," («eller») vises bare på større skjermer."]}),`
`,e.jsx(n.p,{children:"Komponenten bytter layout etter bredden den får, ikke vindusbredden. Under 600px stables innholdet, med opplastingsfeltet over fillista."}),`
`,e.jsx(i,{of:m}),`
`,e.jsx(n.h2,{id:"eksempel",children:"Eksempel"}),`
`,e.jsxs(n.p,{children:["Her har vi lagt ved et eksempel på kode som kan brukes for å få en fungerende FileUpload.",e.jsx("br",{})]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Obs:"})," Hvis du tillater opplasting av flere filer (",e.jsx(n.code,{children:"multiple={true}"}),`), må du håndtere at
filnavnene blir unike. På iOS kan det oppstå en feil der bilder tatt med kamera får samme filnavn, noe som hindrer opplasting av flere
filer med identiske navn. Du kan bruke `,e.jsx(n.code,{children:"getUniqueFileName"}),"."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{children:`import { getFileContent } from './getFileContent';
import { getUniqueFileName } from './getUniqueFileName';
//...

const [uploadDuration, setUploadDuration] = useState(1);
const [uploadShouldFail, setUploadShouldFail] = useState(false);

const sendPostRequest = (url: string, file: any) =>
    new Promise((resolve, reject) => {
        console.log('POST', url, file);
        setTimeout(
            uploadShouldFail ? reject : resolve,
            uploadDuration * 1000,
        );
    });

const sendDeleteRequest = (url: string, file: any) => console.log('DELETE', url, file);

/**
    * State og event handler som knytter sammen API og FileUpload.
*/
const [attachments, setAttachments] = useState<Record<string, { name: string; document?: unknown; error?: string | undefined; }>>({});

const updateAttachment = (file: { name: string; document?: unknown; error?: string | undefined; }) =>
    setAttachments(prevState => ({
        ...prevState,
        [file.name]: file,
    }));

const uploadAttachments = (fileList: FileList | null) => {
    const files = Array.from(fileList || []) as File[];

    // Bygg en oversikt over unike filnavn for denne opplastingen
    const prevState = attachments;
    const uniqueNames: Record<string, string> = {};
    files.forEach(file => {
        uniqueNames[file.name] = getUniqueFileName(file.name, { ...prevState, ...uniqueNames });
    });

    // Add files to attachments with unique names
    setAttachments(prevState =>
        files.reduce<{ [key: string]: { name: string; document?: unknown; error?: string } }>(
            (acc, file) => {
                const newName = uniqueNames[file.name];
                return {
                    ...acc,
                    [newName]: { name: newName }
                };
            },
            prevState || {},
        ),
    );

    // Les filinnhold og last opp til backend med unikt navn
    for (const file of files) {
        const newName = uniqueNames[file.name];
        getFileContent(file)
            .then(content => {
                const attachment = { name: newName, document: { content } };
                return sendPostRequest('/upload', attachment).then(() => attachment);
            })
            .then(attachment => {
                updateAttachment(attachment);
            })
            .catch(() => {
                const attachment = { name: newName, error: 'It did not work' };
                updateAttachment(attachment);
            });
    }
};

const deleteAttachment = (file: { name: string; document?: unknown; error?: string | undefined; }) => {
    sendDeleteRequest('/delete', file);
    setAttachments(prevState => {
        const { ...nextState } = prevState;
        delete nextState[file.name];
        return nextState;
    });
};

const id = useId();

return (
    <>
        <InputGroup>
            <FileUpload
                {...args}
                id={id}
                files={attachments}
                onFilesSelected={fileList => uploadAttachments(fileList)}
                onFilesDropped={files => {
                    if (files) {
                        uploadAttachments(files);
                    }
                }}
                onFileDeleted={file => deleteAttachment(file)}
            />
        </InputGroup>
        <InputGroup label="Opplastningstid (sekunder)">
            <Input
                name="uploadDuration"
                value={uploadDuration}
                type="number"
                min={0}
                step={1}
                onChange={evt => setUploadDuration(Number(evt.target.value) || 0)}
            />
        </InputGroup>
        <InputGroup>
            <Checkbox
                name="uploadShouldFail"
                checked={uploadShouldFail}
                onChange={evt => setUploadShouldFail(evt.target.checked)}
            >
                Opplastning skal feile
            </Checkbox>
        </InputGroup>
    </>
);
`})})]})}function L(t={}){const{wrapper:n}={...s(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(r,{...t})}):r(t)}export{L as default};
