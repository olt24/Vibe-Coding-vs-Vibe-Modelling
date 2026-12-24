/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
/**
 * The one thread on which the backend changes domain objects outside commands. Every task holds
 * {@link #LOCK}; commands that change domain objects take the same lock.
 * @class
 */
export class DomainWriter {
    public static LOCK: any; public static LOCK_$LI$(): any { if (DomainWriter.LOCK == null) { DomainWriter.LOCK = <any>new Object(); }  return DomainWriter.LOCK; }

    static LOG: Logger; public static LOG_$LI$(): Logger { if (DomainWriter.LOG == null) { DomainWriter.LOG = LoggerFactory.getLogger(DomainWriter); }  return DomainWriter.LOG; }

    /*private*/ thread: ScheduledExecutorService;

    /**
     * 
     * @param {() => void} task
     */
    public execute(task: () => void) {
        this.thread.execute(<any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return () =>  (funcInst['run'] ? funcInst['run'] : funcInst) .call(funcInst)})(DomainWriter.guarded(<any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return () =>  (funcInst['run'] ? funcInst['run'] : funcInst) .call(funcInst)})(task))))));
    }

    /**
     * Runs the task again and again, with the given pause after each run.
     * @param {number} pauseMillis
     * @param {() => void} task
     */
    public repeat(pauseMillis: number, task: () => void) {
        this.thread.scheduleWithFixedDelay(<any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return () =>  (funcInst['run'] ? funcInst['run'] : funcInst) .call(funcInst)})(DomainWriter.guarded(<any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return () =>  (funcInst['run'] ? funcInst['run'] : funcInst) .call(funcInst)})(task))))), pauseMillis, pauseMillis, TimeUnit.MILLISECONDS);
    }

    /**
     * 
     */
    public async close() {
        this.thread.shutdown();
        try {
            if (!this.thread.awaitTermination(2, TimeUnit.SECONDS)){
                this.thread.shutdownNow();
            }
        } catch(e) {
            Thread.currentThread().interrupt();
        }
    }

    /*private*/ static guarded(task: () => void): () => void {
        return () => {
            {
                try {
                    (target => (typeof target === 'function') ? target() : (<any>target).run())(task);
                } catch(e) {
                    DomainWriter.LOG_$LI$().error("Changing domain data failed", e);
                }
            };
        };
    }

    constructor() {
        this.thread = Executors.newSingleThreadScheduledExecutor({ newThread: (task) => {
            const worker: Thread = new Thread(<any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return () =>  (funcInst['run'] ? funcInst['run'] : funcInst) .call(funcInst)})(task)), "domain-writer");
            worker.setDaemon(true);
            return worker;
        } });
    }
}
DomainWriter["__class"] = "dtps.DomainWriter";



