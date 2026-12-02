import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '8f61b84c231445078711dcd69c3596cd'
                    }
                    br0: {
                        table: 'sys_script'
                        id: '2c6349a6d15743c0abc27b1210e4c3e3'
                    }
                    cs0: {
                        table: 'sys_script_client'
                        id: '7d8ae2f2c3264b34b34511e948113a58'
                    }
                    'lodash.snakecase@4.1.1/index.js': {
                        table: 'sys_module'
                        id: '92946cd60e71485387da93fec5cab9ef'
                    }
                    'lodash.snakecase@4.1.1/package.json': {
                        table: 'sys_module'
                        id: 'fd7dd4aff81346b8b801c08346365370'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '2efdd81c8cf94601af68887e564958b4'
                    }
                    src_server_script_ts: {
                        table: 'sys_module'
                        id: 'ee411c21e15e4fd2afc37b7286c351cc'
                    }
                }
            }
        }
    }
}
